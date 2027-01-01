import type {
  AdminBanner,
  BannerPlacement,
  BannerStatus,
} from "../../types/banner.types";

/**
 * Represents all editable values managed by the banner form.
 */
export type BannerFormValues = {
  /** Banner title displayed to visitors and administrators. */
  title: string;
  /** Optional descriptive text displayed alongside the banner. */
  description: string;
  /** Desktop banner image path. */
  desktopImage: string;
  /** Mobile banner image path. */
  mobileImage: string;
  /** Optional destination URL opened when the banner is clicked. */
  link: string;
  /** Website section where the banner should appear. */
  placement: BannerPlacement;
  /** Current administrative banner status. */
  status: BannerStatus;
  /** Display order among banners in the same placement. */
  sortOrder: string;
  /** Optional date from which the banner becomes eligible for display. */
  startDate: string;
  /** Optional date after which the banner stops being eligible for display. */
  endDate: string;
};

/**
 * Defines the properties required by the banner form.
 */
export type BannerFormProps = {
  /** Determines whether the form creates or edits a banner. */
  mode: "create" | "edit";
  /** Existing banner data used to initialize the form in edit mode. */
  initialData?: AdminBanner;
};

/**
 * Defines the shared properties for a labeled form field.
 */
export type BannerFormFieldProps = {
  /** Text displayed above the field control. */
  label: string;
  /** Indicates whether the field is required. */
  required?: boolean;
};

/**
 * Defines the properties of a banner image field.
 */
export type BannerImageFieldProps = {
  /** Accessible label describing the image. */
  label: string;
  /** Current image path. */
  value: string;
  /** Updates the selected image path. */
  onChange: (value: string) => void;
  /** Placeholder displayed when the image path is empty. */
  placeholder: string;
};
