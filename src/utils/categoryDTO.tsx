export type CategoryFormData = {
  category: string;
  type: "EVENT" | "BLOG" | "GALLERY";
};

export const CategoryDTO = {
  send: (data: CategoryFormData) => ({
    name: data.category,
    type: data.type,
  }),
  receive: (data: any) => {},
};
