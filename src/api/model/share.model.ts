export const BaseProductSchema = {
  name: {
    th: { type: String, required: true, unique: true },
    en: { type: String, required: true, unique: true },
  },
  scientific: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  description: {
    th: { type: String, required: true },
    en: { type: String, required: true },
  },
  isAuction: { type: Boolean, default: false },
};
