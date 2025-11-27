interface ILocalizedText {
  th: string;
  en: string;
}

export interface ProductType {
  name: ILocalizedText;
  scientific: String;
  price: Number;
  category: String;
  image: String;
  tag?: "best seller" | "new" | "rare";
  description: ILocalizedText;
  isAuction: Boolean;
}
