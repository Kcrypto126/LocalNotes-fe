import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { useForm, type SubmitHandler } from "react-hook-form";
import TextEditor from "./TextEditor";
import FormInput from "~/Components/form/formInput/FormInput";
import StepIndicator from "./StepIndicator";
import FormSelect from "~/Components/form/formSelect/FormSelect"; // adjust path
import { useListStore } from "~/stores/listStore";

const categoryOptions = [
  { value: "coffee", label: "Coffee" },
  { value: "bakery", label: "Bakery" },
  { value: "restaurant", label: "Restaurant" },
  { value: "bar", label: "Bar" },
];

const locationOptions = [
  { value: "paris", label: "Paris" },
  { value: "london", label: "London" },
  { value: "new-york", label: "New York" },
  { value: "tokyo", label: "Tokyo" },
];


interface Cafe {
  id: number;
  name: string;
  tags: string[];
  description: string;
}

interface FormValues {
  name: string;
  category: string;
  location: string;
  notes: string[];
  shareOption: string;
  allowComments: boolean;
  allowShare: boolean;
  specificUsers: string[];
}

interface StepperFormProps {
  title?: string;
  isNew?: boolean;
}

const StepperForm: React.FC<StepperFormProps> = ({ title, isNew }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
      const { watch } = useForm<FormValues>();
  const {stepOneData, setNotes, setCafes, setStepOneData} = useListStore()
  const name = watch("name");
  const category = watch("category");
  const location = watch("location");
  const { register, handleSubmit, formState, control } = useForm<FormValues>({
    defaultValues: {
      name: stepOneData.name,
      category: stepOneData.category,
      location: stepOneData.category,
      notes: stepOneData.notes,
      shareOption: stepOneData.shareOption,
      allowComments: stepOneData.allowComments,
      allowShare: stepOneData.allowShare,
      specificUsers: stepOneData.specificUsers,
    },
  });
  const [notes, setNotesState] = useState(stepOneData.notes);
  // const [notes, setNotes] = useState<string[]>([
  //   "",
  // ]);

  const [cafes] = useState<Cafe[]>([
    { id: 1, name: "Gabi Cafe", tags: ["Chill Spot"], description: "Lorem ipsum dolor sit amet..." },
    { id: 2, name: "L&L Cafe", tags: ["Late Night Food"], description: "Lorem ipsum dolor sit amet, consectetur adipiscing." },
    { id: 3, name: "PT Cafe", tags: ["Chill Spot", "Late Night Food"], description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit" },
    { id: 4, name: "Cafe04", tags: ["Late Night Food"], description: "---" },
  ]);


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


  const onSubmit: SubmitHandler<FormValues> = (data) => {
  const updatedData = { ...data, notes, cafes };
  setStepOneData(updatedData); // ✅ stores everything globally
  setCurrentStep(2);
  console.log(stepOneData)
};


  // --- Horizontal Step Indicator (default) ---
  

  // --- Step 1 ---
const Step1 = () => (
    <div className="">
      {/* Title (only if passed in) */}
      {title && (
        <h2 className={`mb-6 madimi-one-regular text-4xl`}>
          {title}
        </h2>
      )}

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
            <FormSelect
                name="category"
                label="Category"
                control={control}
                formState={formState}
                rules={{ required: "Category is required" }}
                placeholder="Select category"
                options={categoryOptions}
            />

            {/* Location */}
            <FormSelect
                name="location"
                label="Location"
                control={control}
                formState={formState}
                placeholder="Select location"
                  rules={{ required: "Category is required" }}
                options={locationOptions}
            />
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
                <TextEditor value={note} onChange={(content) => updateNote(index, content)} />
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
          </div>

          {/* Cafes */}
          <div className="space-y-4 mb-6">
            {stepOneData.cafes.map((cafe) => (
              <div key={cafe.id} className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg">
                <div className="flex items-center gap-4 mb-2">
                 <Icon icon="mdi:drag" className="w-4 h-4 text-gray-400" />
                    <span className="font-medium text-gray-900 mr-4">{cafe.name}</span>
                    <div className="flex gap-2">
                      {cafe.tags.map((tag, i) => (
                        <span
                          key={i}
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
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
                <div className="flex items-center gap-2">
                  <p className="text-sm text-gray-600 text-ellipsis text-left">{cafe.description}</p>
                  <button type="button" className="p-2 text-gray-400 hover:text-gray-600">
                    <Icon icon="mdi:pencil-outline" className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    className="p-2 text-gray-400 hover:text-red-600"
                  >
                    <Icon icon="mdi:delete-outline" className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={addNote}
              className="flex items-center gap-2 text-base font-medium text-[#0A86CD] px-6 bg-white rounded-xl py-3 shadow-xl mt-3"
            >
              <Icon icon="mdi:plus" className="w-4 h-4" />
              Create New Tag
            </button>
          </div>
          {/* Actions */}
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
              onClick={() => setCurrentStep(2)}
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
  // const shareOption = watch("shareOption");
  // const allowComments = watch("allowComments");
  // const allowShare = watch("allowShare");
  // console.log(notes)
  const {stepOneData}= useListStore();
  const {cafes}= stepOneData;

  return (
    <div className="">
        {title && (
        <h2 className={`mb-6 madimi-one-regular text-4xl`}>
          {title}
        </h2>
      )}
      <div className={`grid gap-10 ${isNew ? "grid-cols-1 lg:grid-cols-3 " : "lg:grid-cols-2"}`}>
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
            {["Public", "Friends Only", "Private", "Share with Specific People"].map(
              (option) => (
                <label
                  key={option}
                  className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                >
                  <input
                    type="radio"
                    value={option}
                    {...register("shareOption")}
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
              )
            )}
          </div>

          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                {...register("allowComments")}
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
                {...register("allowShare")}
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
        <div className={`lg:col-span-1`}>
          <h3 className="text-lg font-semibold mb-6">Review Your List</h3>

          <div className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Icon
                  icon="mdi:clipboard-list-outline"
                  className="w-5 h-5 text-blue-600"
                />
              </div>
              <h4 className="text-lg font-semibold text-gray-900">{stepOneData.name}</h4>
            </div>

            <div className="mb-4">
              <div className="text-sm text-gray-600 mb-2">
                <strong>Category:</strong> {stepOneData.category} &nbsp;&nbsp;&nbsp;
                <strong>Location:</strong> {stepOneData.location}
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

            <div className="space-y-3">
              {stepOneData.cafes.map((cafe) => (
                <div
                  key={cafe.id}
                  className="flex items-start justify-between py-2"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-medium text-gray-900">
                        {cafe.name}
                      </span>
                      <div className="flex gap-2">
                        {cafe.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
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
                    <p className="text-sm text-gray-600">{cafe.description}</p>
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
          >
            Save Draft
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2"
          >
            Publish
            <Icon icon="mdi:rocket-launch-outline" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};


  return (
    <div className="py-8">
      <div className="bg-white p-8 rounded-xl shadow-xs">
        {!isNew && (
          <StepIndicator currentStep={currentStep} direction="horizontal" />
        )}
        {currentStep === 1 ? <Step1 /> :  <Step2 /> }
      </div>
    </div>
  );
};

export default StepperForm;
