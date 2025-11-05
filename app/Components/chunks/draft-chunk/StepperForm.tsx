import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import { useForm, type SubmitHandler } from "react-hook-form";
import TextEditor from "./TextEditor";
import FormInput from "~/Components/form/formInput/FormInput";
import StepIndicator from "./StepIndicator";
import FormSelect from "~/Components/form/formSelect/FormSelect"; // adjust path
import { useListStore } from "~/stores/listStore";
import TagManager from "./TagManager";
import Map from "../../UI/Map";
import { useDraft } from "./useDraft";
import PublishedModal from "./PublishedModal";
import LoadingOverlay from "./LoadingOverlay";
import getColor from "~/utils/helpers/ui-helpers";
interface Location {
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
}

interface Cafe {
  id: number;
  name: string;
  tags: string[];
  description: string;
}

interface FormValues {
  name: string;
  category: string;
  location: Location;
  notes: string[];
  shareOption: string;
  allowComments: boolean;
  allowShare: boolean;
  specificUsers: string[];
}

interface StepperFormProps {
  title?: string;
  isNew?: boolean;
  close?: () => void;
}

const StepperForm: React.FC<StepperFormProps> = ({ title, isNew, close }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const { stepOneData, setNotes, setStepOneData } = useListStore();
  const [showPublishedModal, setShowPublishedModal] = useState(false);
  const h = useDraft();
  if (h.loading) {
    return (
      <div>
        <LoadingOverlay
          text="Publishing List....."
          subText="Please wait while we publish your list"
        />
      </div>
    );
  }
  const getBusinessName = (businessId?: string) => {
    if (!businessId || !h.business) return "";
    const business = h?.business?.find((b: any) => b.id === businessId);
    return business?.name || "";
  };
  const { register, formState, control, watch } = useForm<FormValues>({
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
  const formatLocation = (location: any) => {
    const parts = [location.city, location.region, location.country].filter(
      Boolean
    );
    return parts.join(", ") || "";
  };

  const updateNote = (index: number, content: string) => {
    const updated = [...notes];
    updated[index] = content;
    setNotesState(updated);
    setNotes(updated);
  };
  const addNote = () => {
    const updated = [...notes, "<p>Write something...</p>"];
    setNotesState(updated);
    setNotes(updated);
  };

  const removeNote = (index: number) => {
    const updated = notes.filter((_, i) => i !== index);
    setNotesState(updated);
    setNotes(updated);
  };

  const Step1 = () => (
    <div className="">
      {title && <h2 className={`mb-6 madimi-one-regular text-4xl`}>{title}</h2>}

      <div className={`grid ${isNew ? "grid-cols-1 lg:grid-cols-3" : ""}`}>
        {isNew && (
          <div className="lg:col-span-1">
            <StepIndicator currentStep={currentStep} direction="vertical" />
          </div>
        )}

        {/* Right Column */}
        <div className={`${isNew ? "lg:col-span-2" : ""}`}>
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
            <div className="flex-1">
              <label className="block text-sm font-bold text-black mb-2">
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
            {notes.map((note, index) => (
              <div key={index} className="p-4 mb-3">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-sm font-medium text-gray-700">
                    Note {index + 1}
                  </h4>
                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => removeNote(index)}
                      className="p-4 text-red-600"
                    >
                      <Icon icon="mdi:close" className="w-4 h-4 text-red-400" />
                    </button>
                  )}
                </div>
                <TextEditor
                  value={note}
                  onChange={(content) => updateNote(index, content)}
                />
              </div>
            ))}
            <button
              type="button"
              onClick={addNote}
              className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 mt-3"
            >
              <Icon icon="mdi:plus" className="w-4 h-4" />
              Add Note
            </button>
            <TagManager />
          </div>
          <div className="flex justify-between mt-8">
            <button
              type="button"
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Save Draft
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2"
              onClick={() => {
                // Get current form values
                const currentName = watch("name");
                setStepOneData({ name: currentName });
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
    const payload = {
      items: stepOneData.items,
      name: stepOneData.name,
      category: stepOneData.category.id,
      location: stepOneData.location,
      notes: stepOneData.notes.join(""),
      privacy: stepOneData.shareOption,
      others_can_share: stepOneData.allowShare,
      others_can_comment: stepOneData.allowComments,
      is_published: true,
      shared_with: stepOneData.specificUsers,
    };

    return (
      <div className="pt-4">
        {title && (
          <h2 className={`mb-6 madimi-one-regular text-4xl`}>{title}</h2>
        )}
        <div
          className={`grid gap-10 ${isNew ? "grid-cols-1 lg:grid-cols-3 " : "lg:grid-cols-[1fr_1.7fr]"}`}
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
                        <button
                          type="button"
                          className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900"
                        >
                          <Icon icon="mdi:plus" className="w-4 h-4" />
                          Add User
                        </button>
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

                {/* Render notes */}
                {stepOneData.notes?.map((note, i) => (
                  <div
                    key={i}
                    className="text-sm text-gray-600 mb-1"
                    dangerouslySetInnerHTML={{ __html: note }}
                  />
                ))}
              </div>

              {/* <div className="space-y-3">
                {stepOneData?.items?.map((tag) => (
                  <div
                    key={tag.id}
                    className="flex items-start justify-between py-2"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-medium text-gray-900">
                          {getBusinessName(tag.business)}
                        </span>
                        <div className="flex gap-2">
                          {tag.new_tags.map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className={`px-2 py-1 rounded-full text-xs font-medium text-nowrap ${
                                tag === "Chill Spot"
                                  ? "bg-teal-100 text-teal-800"
                                  : "bg-blue-100 text-blue-800"
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">{tag.description}</p>
                    </div>
                  </div>
                ))}
              </div> */}
              <div className="space-y-4 mb-6">
                {stepOneData.items.map((tag) => (
                  <div
                    key={tag.id}
                    className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg"
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <span className="font-medium text-gray-900 mr-4">
                        {getBusinessName(tag.business)}
                      </span>
                      <div className="flex gap-2">
                        {tag.new_tags.map((tag, i) => (
                          <span
                            key={i}
                            className={`px-3 py-1 rounded-md text-sm font-medium ${getColor(tag)}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-gray-600 text-ellipsis text-left">
                        {tag.description}
                      </p>
                    </div>
                  </div>
                ))}
                {/* <TagManager /> */}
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
            >
              Save Draft
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2"
              onClick={() => {
                h.publish(payload);
              }}
            >
              {h.loading === true ? "Publishing" : "Publish"}
              
              {h.loading === true ? (
                <Icon
                  icon="eos-icons:three-dots-loading"
                  width="48"
                  height="32"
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
      {/* Loading Overlay */}
      {h.loading && (
        <LoadingOverlay
          text="Publishing List....."
          subText="Please wait while we publish your list"
        />
      )}

      <div
        className={`py-8 ${!isNew ? "relative max-h-4/5 overflow-y-scroll bg-white no-scrollbar w-3/4" : ""}`}
      >
        {!isNew && (
          <div
            className="text-black font-bold text-xl absolute right-2 top-2 pointer"
            onClick={close}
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
      {showPublishedModal && (
        <PublishedModal
          isOpen={showPublishedModal}
          onClose={() => setShowPublishedModal(false)}
        />
      )}
    </>
  );
};

export default StepperForm;
