export interface ITAssetsModel {
  AssetID: number;

  // Laptop
  LaptopCode?: number;
  LaptopModel_LatinName?: string;
  LaptopModel_LocalName?: string;
  SerialNumber?: string;

  ReceivedDate?: Date;

  // Power Strip
  PowerStripCode?: number;
  PowerStripType_LatinName?: string;
  PowerStripType_LocalName?: string;
  PowerStrip_Count?: number;

  // Headphone
  HeadPhoneCode?: number;
  HeadphoneType_LatinName?: string;
  HeadphoneType_LocalName?: string;

  // Charger
  ChargerCode?: number;
  ChargerType_LatinName?: string;
  ChargerType_LocalName?: string;

  // General
  AssetType: number;   // 1=Laptop, 2=Charger, 3=PowerStrip, 4=Headphone
  Staff_Key: number;
  IsActive: boolean;
}
