import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import accountServices from "~/http/account-api/account.services";
import { useForm } from "react-hook-form";
import FormInput from "~/Components/form/formInput/FormInput"; 
import { enqueueSnackbar } from "notistack";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: () => void;
  currentName?: string;
  currentBio?: string;
}

// Form data interface
interface ProfileFormData {
  name: string;
  bio: string;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  onSave,
  currentName = "",
  currentBio = "",
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState,
    reset,
    setValue,
    watch,
  } = useForm<ProfileFormData>({
    defaultValues: {
      name: currentName,
      bio: currentBio,
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        name: currentName,
        bio: currentBio,
      });
      setError(null);
      setSuccess(false);
    }
  }, [isOpen, currentName, currentBio, reset]);

  const onSubmit = async (data: ProfileFormData) => {
    // Validation
    if (!data.name.trim()) {
      setError("Name is required");
      return;
    }

    if (data.name.trim().length > 100) {
      setError("Name must be less than 100 characters");
      return;
    }

    if (data.bio.length > 500) {
      setError("Bio must be less than 500 characters");
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const dto = {
        name: data.name.trim(),
        bio: data.bio.trim(),

      };

      await accountServices.updateAccount(dto);
      setSuccess(true);
      
    //   // Notify parent
    //   onSave?.();
      
    //   setTimeout(() => {
    //     onClose();
    //   }, 1500);
      
    } catch (err: any) {
      console.error("Failed to update profile:", err);
      setError(
        err.response?.data?.message || 
        err.message || 
        "Failed to update profile. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-white shadow-xl transition-all">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 p-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Edit Profile</h3>
              <p className="text-sm text-gray-500 mt-1">Update your profile information</p>
            </div>
            <button
              onClick={onClose}
              disabled={isLoading}
              className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon icon="ph:x" className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="p-6">
            {/* Name Field */}
            <FormInput
              label="Name *"
              name="name"
              type="text"
              placeholder="Enter your name"
              register={register}
              formState={formState}
              rules={{
                required: "Name is required",
                maxLength: {
                  value: 50,
                  message: "Name must be less than 100 characters"
                },
                validate: (value: string) => {
                  const trimmed = value.trim();
                  if (trimmed.length === 0) return "Name cannot be empty";
                  return true;
                }
              }}
              disabled={isLoading}
              bottomLabel={"Mx 50 Characters"}
            />

            {/* Bio Field */}
            <FormInput
              label="Bio"
              name="bio"
              type="textarea"
              placeholder="Tell others about yourself..."
              register={register}
              formState={formState}
              disabled={isLoading}
            />

            {/* Error Message */}
            {error && !formState.errors.name && !formState.errors.bio && (
              <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center text-red-700">
                  <Icon icon="ph:warning-circle" className="w-5 h-5 mr-2" />
                  <span className="text-sm">{error}</span>
                </div>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="mb-6 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center text-green-700">
                  <Icon icon="ph:check-circle" className="w-5 h-5 mr-2" />
                  <span className="text-sm">Profile updated successfully!</span>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-4 py-2.5 text-sm font-medium text-white bg-primary rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[100px]"
              >
                {isLoading ? (
                  <>
                    <Icon 
                      icon="svg-spinners:ring-resize" 
                      className="w-5 h-5 mr-2" 
                    />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;