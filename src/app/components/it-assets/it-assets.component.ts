import { Component } from '@angular/core';
import { ITAssetsModel } from '../../models/IT_AssetsModel';
import { ItAssetsService } from '../../services/IT_AssetsSetup/it-assets.service';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-it-assets',
  standalone: false,
  templateUrl: './it-assets.component.html',
  styleUrl: './it-assets.component.css'
})
export class ItAssetsComponent {

  selectedType: number = 0;
  assets: ITAssetsModel[] = [];
  savedAssets: ITAssetsModel[] = [];
isEditMode: boolean = false;
  currentEditId: number = 0;
  isLoading: boolean = false;

constructor(private service: ItAssetsService,
  private toastr: ToastrService) { }

  ngOnInit() {
    // this.loadSavedAssets();
  }


  selectType(type: number) {
  this.selectedType = type;
  this.loadSavedAssets(type);
}
  getTypeName(): string {
    switch (this.selectedType) {
      case 1: return 'Laptop';
      case 2: return 'Charger';
      case 3: return 'Power Strip';
      case 4: return 'Headphone';
      default: return '';
    }
  }

loadSavedAssets(assetType?: number) {
  this.service.getAll(assetType).subscribe((res: ITAssetsModel[]) => {
    this.savedAssets = res;
  });
  }


  addRow() {
    this.assets.push({
      AssetID: 0,
      AssetType: this.selectedType,
      Staff_Key: 1,
      IsActive: true
    } as ITAssetsModel);
  }

  removeRow(index: number) {
    this.assets.splice(index, 1);
  }


//   //
//  saveAll() {
//   if (!this.assets.length) return;
//     this.isLoading = true;
//    setTimeout(() => {
//       this.savedAssets.push(...this.assets);
//       this.assets = [];
//       this.isLoading = false;
//       alert('Assets saved successfully!');
//     }, 1500);

//   if (this.isEditMode) {
//     this.service.update(this.assets[0]).subscribe({
//       next: () => {
//         this.toastr.success('Updated successfully ✅');
//         this.resetForm();
//         this.loadSavedAssets(this.selectedType);
//       },
//       error: () => {
//         this.toastr.error('Update failed ❌');
//       }
//     });
//   } else {
//     this.service.save(this.assets).subscribe({
//       next: () => {
//         this.toastr.success('Saved successfully ✅');
//         this.resetForm();
//         this.loadSavedAssets(this.selectedType);
//       },
//       error: () => {
//         this.toastr.error('Save failed ❌');
//       }
//     });
//   }
  // }
  saveAll() {
    if (!this.assets.length) {
      this.toastr.warning('No assets to save!');
      return;
    }

    if (!this.validateAssets()) return;

    this.isLoading = true;

    if (this.isEditMode) {
      this.service.update(this.assets[0]).subscribe({
        next: () => {
          this.toastr.success('Updated successfully ✅');
          this.resetForm();
          this.loadSavedAssets(this.selectedType);
          this.isLoading = false;
        },
        error: () => {
          this.toastr.error('Update failed ❌');
          this.isLoading = false;
        }
      });
    } else {
      this.service.save(this.assets).subscribe({
        next: () => {
          this.toastr.success('Saved successfully ✅');
          this.resetForm();
          this.loadSavedAssets(this.selectedType);
          this.isLoading = false;
        },
        error: () => {
          this.toastr.error('Save failed ❌');
          this.isLoading = false;
        }
      });
    }
  }
  delete(item: ITAssetsModel) {
  if (!confirm('Are you sure?')) return;

  item.IsActive = false;

  this.service.update(item).subscribe(() => {
    this.toastr.warning('Deleted successfully');
    this.loadSavedAssets(this.selectedType);
  });
}
 edit(item: ITAssetsModel) {
  this.isEditMode = true;
  this.currentEditId = item.AssetID;
  this.selectedType = item.AssetType;

  this.assets = [{ ...item }];

  this.toastr.info('Edit mode activated ✏️');
}
  resetForm() {
  this.assets = [];
  this.isEditMode = false;
  this.currentEditId = 0;
  }
  validateAssets(): boolean {
  for (let i = 0; i < this.assets.length; i++) {
    const item = this.assets[i];

    switch (item.AssetType) {
      case 1: // Laptop
        if (
          !item.LaptopCode ||
          !item.LaptopModel_LatinName?.trim() ||
          !item.LaptopModel_LocalName?.trim() ||
          // !item.ReceivedDate ||
          !item.SerialNumber?.trim()
        ) {
          this.toastr.error(`Please fill all required fields in row ${i + 1} for Laptop.`);
          return false;
        }
        break;

      case 2: // Charger
        if (
          !item.ChargerCode ||
          !item.ChargerType_LatinName?.trim() ||
          !item.ChargerType_LocalName?.trim()
          // !item.ReceivedDate
        ) {
          this.toastr.error(`Please fill all required fields in row ${i + 1} for Charger.`);
          return false;
        }
        break;

      case 3: // Power Strip
        if (
          !item.PowerStripCode ||
          !item.PowerStripType_LatinName?.trim() ||
          !item.PowerStripType_LocalName?.trim() ||
          !item.PowerStrip_Count
          // !item.ReceivedDate
        ) {
          this.toastr.error(`Please fill all required fields in row ${i + 1} for Power Strip.`);
          return false;
        }
        break;

      case 4: // Headphone
        if (
          !item.HeadPhoneCode ||
          !item.HeadphoneType_LatinName?.trim() ||
          !item.HeadphoneType_LocalName?.trim() 
          // !item.ReceivedDate
        ) {
          this.toastr.error(`Please fill all required fields in row ${i + 1} for Headphone.`);
          return false;
        }
        break;
    }
  }

  return true;
}
  }
