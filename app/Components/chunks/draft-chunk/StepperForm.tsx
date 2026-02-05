import React, { useState, useEffect, useCallback } from "react";
import { Icon } from "@iconify/react";
import { useForm, type SubmitHandler } from "react-hook-form";
import TextEditor from "./TextEditor/TextEditor";
import FormInput from "~/Components/form/formInput/FormInput";
import StepIndicator from "./StepIndicator";
import FormSelect from "~/Components/form/formSelect/FormSelect";
import { useListStore } from "~/stores/listStore";
import TagManager from "./TagManager";
import Map from "../../UI/Map";
import { useDraft } from "./useDraft";
import LoadingOverlay from "./LoadingOverlay";
import { useUserStore } from "~/stores/UserStore";
import { debounce } from "lodash";
import accountServices from "~/http/account-api/account.services";
import type { searchUserDAO } from "~/http/account-api/types";
import UserSearchInput from "./UserSearchInput";
import { enqueueSnackbar } from "notistack";
import type { Tag, Item, BusinessDAO, TagDAO, UnverifiedBusiness  } from "~/http/list-api/types";

interface Location {
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
}

interface FormValues {
  name: string;
  category: string;
  location: Location;
  notes: string;
  shareOption: string;
  allowComments: boolean;
  allowShare: boolean;
  specificUsers: string[];
}

interface StepperFormProps {
  title?: string;
  isNew?: boolean;
  close?: () => void;
  id?: string;
}

const StepperForm: React.FC<StepperFormProps> = ({ title, isNew, close, id }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const { stepOneData, setNotes, setStepOneData, resetStepOneData } =
    useListStore();
  const h = useDraft(id);
  const [usernameInput, setUsernameInput] = useState<string>("");
  const [searchResults, setSearchResults] = useState<searchUserDAO[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [showSearchResults, setShowSearchResults] = useState<boolean>(false);
  const [selectedUsers, setSelectedUsers] = useState<searchUserDAO[]>([]);
  const [draftLoading, setDraftLoading] = useState(false);
  const searchInputRef = React.useRef<HTMLDivElement>(null);


  const getBusinessName = (businessId?: string) => {
    if (!businessId || !h.business) return "";
    const business = h?.business?.find((b: any) => b.id === businessId);
    return business?.name || "";
  };
 const mapApiItemsToStore = (items: Item[]): Tag[] =>
  items.map((it) => ({
    id: Number(it.id),              
    business: it.business?.id,
    new_tags: it.tags.map((t) => t.name), 
    description: it.description,
    unverified_business: it.unverified_business?.name,
  }));



useEffect(() => {
  if (!h.existing?.data || currentStep !== 1) return;

  const d = h.existing.data;

  setStepOneData({
    name: d.name,
    category: { id: d.category, name: d.category },
    location: d.location,
    notes: d.notes,
    items: mapApiItemsToStore(d.items),
  });
  setNotes(d.notes);
}, [h.existing, currentStep, setStepOneData, setNotes])
  const { register, formState, control, watch, getValues } =
    useForm<FormValues>({
      defaultValues: {
        name: stepOneData.name,
        category: stepOneData.category.name,
        location: stepOneData.location,
        notes: stepOneData.notes,
        shareOption: stepOneData.shareOption,
        allowComments: stepOneData.allowComments,
        allowShare: stepOneData.allowShare,
        specificUsers: stepOneData.specificUsers,
      },
    });

  const [notes, setNotesState] = useState(stepOneData.notes);
  const draftPayload = {
    items: stepOneData.items,
    name: stepOneData.name,
    category: stepOneData.category.id,
    location: stepOneData.location,
    notes: stepOneData.notes,
    status: "Draft",
  };
  const formatLocation = (location: any) => {
    const parts = [location.city, location.region, location.country].filter(
      Boolean
    );
    return parts.join(", ") || "";
  };

  const updateNote = (content: string) => {
    const updated = content;
    setNotesState(updated);
    setNotes(updated);
  };

  // Debounced search function for users
  const searchUsers = useCallback(
    debounce(async (query: string) => {
      if (!query.trim()) {
        setSearchResults([]);
        setShowSearchResults(false);
        setIsSearching(false);
        return;
      }

      try {
        setIsSearching(true);
        const response = await accountServices.searchUser({ q: query });

        if (response.data?.data) {
          setSearchResults(response.data.data);
          setShowSearchResults(true);
        } else {
          setSearchResults([]);
          setShowSearchResults(false);
        }
      } catch (error) {
        console.error("Error searching users:", error);
        setSearchResults([]);
        setShowSearchResults(false);
      } finally {
        setIsSearching(false);
      }
    }, 300),
    []
  );

  useEffect(() => {
    searchUsers(usernameInput);

    return () => {
      searchUsers.cancel();
    };
  }, [usernameInput, searchUsers]);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target as Node)
      ) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleAddUser = (user: searchUserDAO) => {
    if (!selectedUsers.some((selectedUser) => selectedUser.id === user.id)) {
      const newSelectedUsers = [...selectedUsers, user];
      setSelectedUsers(newSelectedUsers);

      const userIds = newSelectedUsers.map((user) => user.id);
      setStepOneData({ specificUsers: userIds });

      setUsernameInput("");
      setShowSearchResults(false);
    }
  };

  // Handle user removal
  const handleRemoveUser = (userId: string) => {
    const newSelectedUsers = selectedUsers.filter((user) => user.id !== userId);
    setSelectedUsers(newSelectedUsers);

    // Update stepOneData
    const userIds = newSelectedUsers.map((user) => user.id);
    setStepOneData({ specificUsers: userIds });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (searchResults.length > 0 && usernameInput.trim()) {
        handleAddUser(searchResults[0]);
      }
    }
  };

  const handleSearchInputClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (usernameInput.trim() && searchResults.length > 0) {
      setShowSearchResults(true);
    }
  };

  const Step1 = () => (
    <div className="">
      {title && <h2 className={`mb-6 madimi-one-regular text-4xl`}>{title}</h2>}

      <div className={`grid ${isNew ? "grid-cols-1 lg:grid-cols-4" : ""}`}>
        {isNew && (
          <div className="lg:col-span-1">
            <StepIndicator currentStep={currentStep} direction="vertical" />
          </div>
        )}

        {/* Right Column */}
        <div className={`${isNew ? "lg:col-span-3" : ""}`}>
          {/* Name */}
          <FormInput
            name="name"
            label="Name"
            type="text"
            register={register}
            formState={formState}
            rules={{ required: "Name is required" }}
            placeholder="Enter list name"
          />

          <div className="flex items-center justify-between gap-x-8 mb-4">
            {/* Category */}
            <div className="flex-1">
              <FormSelect
                name="category"
                label="Category"
                control={control}
                formState={formState}
                rules={{ required: "Category is required" }}
                placeholder="Select category"
                options={h?.categories?.map((cat: any) => ({
                  label: cat.name,
                  value: cat.id,
                  ...cat,
                }))}
                onChange={(selected) => {
                  const fullCategory = h.categories?.find(
                    (cat: any) => cat.id === selected?.value
                  );
                  setStepOneData({ category: fullCategory });
                }}
              />
            </div>

            {/* Location */}
            <div className="flex-[2.5]">
              <label className="block text-sm font-semibold text-black mt-5">
                Location <span className="text-red-500">*</span>
              </label>
              <Map
                apiToken={
                  "REPLACE_WITH_VITE_MAPBOX_TOKEN"
                }
                defaultValue={formatLocation(stepOneData.location)}
                onLocationSelected={(location) => {
                  setStepOneData({ location });
                }}
                placeholder="Search for a city or location"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-black mb-2">
              Notes
            </label>
            <TextEditor
              value={notes}
              onChange={(content) => updateNote(content)}
            />
            <label className="block text-sm font-bold text-black mt-5">
              Add Place
            </label>
            <TagManager />
          </div>
          <div className="flex justify-between mt-8">
            <button
              type="button"
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              onClick={() => {
                const currentValues = getValues();
                setStepOneData({ name: currentValues.name });
                const updatedPayload = {
                  ...draftPayload,
                  name: currentValues.name,
                };
                h.createDraft(updatedPayload);
              }}
            >
              {h.draftLoading === true ? "Saving Draft" : "Save Draft"}
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2"
              onClick={() => {
                const currentName = watch("name");
                setStepOneData({ name: currentName });
                if (!stepOneData.category.id) {
                  enqueueSnackbar({
                    variant: "error",
                    message: "Please Select a Category",
                  });
                  return;
                }
                if (!stepOneData.location) {
                  enqueueSnackbar({
                    variant: "error",
                    message: "Please Select a Location",
                  });
                  return;
                }
                if (stepOneData.notes.length < 0) {
                  enqueueSnackbar({
                    variant: "error",
                    message: "Please Save your Notes",
                  });
                  return;
                }
                setCurrentStep(2);
              }}
            >
              Next
              <Icon icon="mdi:arrow-right" width="20" height="20" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const Step2 = () => {
    const h = useDraft();
    const { stepOneData } = useListStore();

    function getSharedOption(shareOption: string) {
      switch (shareOption) {
        case "Public":
          return "Public";
        case "Friends Only":
          return "Friends";
        case "Private":
          return "Private";
        case "Share with Specific People":
          return "Specific People";
        default:
          return "Public";
      }
    }



      useEffect(() => {
  if (!h.existing?.data) return;
  const d = h.existing.data;
  setStepOneData({
    shareOption: getSharedOption(d.privacy),
    allowComments: d.others_can_comment,
    allowShare: d.others_can_share,
    specificUsers: d.shared_with ?? [],
  });
  setNotes(d.notes);
}, [h.existing, setStepOneData, setNotes]);

    const payload = {
      items: stepOneData.items,
      name: stepOneData.name,
      category: stepOneData.category.id,
      location: stepOneData.location,
      notes: stepOneData.notes,
      privacy: getSharedOption(stepOneData.shareOption),
      others_can_share: stepOneData.allowShare,
      others_can_comment: stepOneData.allowComments,
      status: "Published",
      shared_with: stepOneData.specificUsers,
    };
    const draftPayload = {
      items: stepOneData.items,
      name: stepOneData.name,
      category: stepOneData.category.id,
      location: stepOneData.location,
      notes: stepOneData.notes,
      privacy: getSharedOption(stepOneData.shareOption),
      others_can_share: stepOneData.allowShare,
      others_can_comment: stepOneData.allowComments,
      status: "Draft",
      shared_with: stepOneData.specificUsers,
    };
    const isSpecificPeople =
      watch("shareOption") === "Share with Specific People";

    return (
      <div className="pt-4">
        {title && (
          <h2 className={`mb-6 madimi-one-regular text-4xl`}>{title}</h2>
        )}
        <div
          className={`grid gap-10 ${isNew ? "grid-cols-1 lg:grid-cols-3 " : "lg:grid-cols-[1fr_1.5fr]"}`}
        >
          {isNew && (
            <div className="lg:col-span-1">
              <StepIndicator currentStep={currentStep} direction="vertical" />
            </div>
          )}

          <div className={`${isNew ? "lg:col-span-1" : "lg:col-span-1"}`}>
            <h3 className="text-lg font-semibold mb-6">
              How should your list be shared?
            </h3>

            <div className="space-y-4 mb-6">
              {[
                "Public",
                "Friends Only",
                "Private",
                "Share with Specific People",
              ].map((option) => (
                <label
                  key={option}
                  className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                >
                  <input
                    type="radio"
                    value={option}
                    {...register("shareOption", {
                      onChange: (e) => {
                        setStepOneData({ shareOption: e.target.value });
                        if (e.target.value !== "Share with Specific People") {
                          setSelectedUsers([]);
                          setStepOneData({ specificUsers: [] });
                        }
                      },
                    })}
                    className="mt-1 text-orange-500 focus:ring-orange-500"
                    defaultChecked={stepOneData.shareOption === option}
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{option}</div>
                    {option === "Public" && (
                      <div className="text-sm text-gray-500">
                        Show everyone who can see this list
                      </div>
                    )}
                    {option === "Friends Only" && (
                      <div className="text-sm text-gray-500">
                        Only your followers will see this list
                      </div>
                    )}
                    {option === "Private" && (
                      <div className="text-sm text-gray-500">
                        Only you can see the list. Good for drafts.
                      </div>
                    )}
                    {option === "Share with Specific People" && (
                      <>
                        <div className="text-sm text-gray-500 mb-3">
                          Share with specific people via usernames or email
                        </div>
                        {isSpecificPeople && (
                          <UserSearchInput
                            selectedUsers={selectedUsers}
                            onAddUser={handleAddUser}
                            onRemoveUser={handleRemoveUser}
                          />
                        )}
                      </>
                    )}
                  </div>
                </label>
              ))}
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  {...register("allowComments", {
                    onChange: (e) => {
                      setStepOneData({ allowComments: e.target.checked });
                    },
                  })}
                  defaultChecked={stepOneData.allowComments}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-900">
                  Allow others to comment
                </span>
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  {...register("allowShare", {
                    onChange: (e) => {
                      setStepOneData({ allowShare: e.target.checked });
                    },
                  })}
                  defaultChecked={stepOneData.allowShare}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-900">
                  Allow others to share the list
                </span>
              </label>
            </div>
          </div>

          {/* --- Right Column --- */}
          <div
            className={`$${isNew ? "lg:col-span-1" : "lg:col-span-1 w-full"} bg-gray-50 p-6`}
          >
            <h3 className="text-lg font-semibold mb-6">Review Your List</h3>

            <div className="bg-white rounded-lg p-3 w-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Icon
                    icon="mdi:clipboard-list-outline"
                    className="w-5 h-5 text-blue-600"
                  />
                </div>
                <h4 className="text-lg font-semibold text-gray-900">
                  {stepOneData.name}
                </h4>
              </div>

              <div className="mb-4">
                <div className="text-sm text-gray-600 mb-2">
                  <strong>Category:</strong> {stepOneData.category.name}{" "}
                  &nbsp;&nbsp;&nbsp;
                  <strong>Location:</strong>{" "}
                  {formatLocation(stepOneData.location)}
                </div>

                <div
                  className="text-sm text-gray-600 mb-1 tiptap-editor"
                  dangerouslySetInnerHTML={{ __html: stepOneData.notes }}
                />
              </div>

              <div className="space-y-4 mb-6">
                {stepOneData.items.map((tag) => (
                  <div
                    key={tag.id}
                    className="grid grid-cols-[1fr_1.2fr] items-center justify-between overflow-clip p-4 bg-gray-50 border border-gray-200 rounded-lg"
                  >
                    <div className="flex col-span-1 items-center gap-4 mb-2">
                      <span className="font-medium text-gray-900 mr-4 text-nowrap">
                        {getBusinessName(tag.business) ||
                          tag.unverified_business}
                      </span>
                      <div className="flex gap-2 flex-wrap">
                        {tag.new_tags.map((tag, i) => (
                          <span
                            key={i}
                            className={`px-3 py-1 rounded-md text-sm font-medium text-nowrap`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="col-span-1 items-center">
                      <p className="text-sm text-gray-600 text-ellipsis text-wrap text-left w-11/12">
                        {tag.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* --- Footer --- */}
        <div className="flex justify-between mt-8">
          <button
            type="button"
            onClick={() => setCurrentStep(1)}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2"
          >
            <Icon icon="mdi:arrow-left" className="w-4 h-4" />
            Back to Step 1
          </button>
          <div className="flex gap-3">
            <button
              type="button"
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              onClick={() => {
                setDraftLoading(true);
                h.createDraft(draftPayload);
              }}
            >
              {h.draftLoading === true ? "Saving Draft" : "Save Draft"}
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2"
              onClick={() => {
                id ? h.updateList(id,payload) : h.publish(payload)
              }}
            >
              {h.loading === true ? "Publishing" : "Publish"}

              {h.loading === true ? (
                <Icon
                  icon="eos-icons:three-dots-loading"
                  width="48"
                  height="16"
                  style={{ color: "#fff" }}
                />
              ) : (
                <Icon icon="mdi:rocket-launch-outline" className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div
        className={`py-8 ${!isNew ? "relative max-h-4/5 overflow-y-scroll bg-white no-scrollbar w-3/4" : ""}`}
      >
        {!isNew && (
          <div
            className="text-black font-bold text-xl absolute right-2 top-2 pointer"
            onClick={() => {
              close?.();
              resetStepOneData();
            }}
          >
            X
          </div>
        )}
        <div
          className={` p-8 ${isNew ? "rounded-xl bg-white" : ""} shadow-xs `}
        >
          {!isNew && (
            <StepIndicator currentStep={currentStep} direction="horizontal" />
          )}
          {currentStep === 1 ? <Step1 /> : <Step2 />}
        </div>
      </div>
    </>
  );
};

export default StepperForm;
