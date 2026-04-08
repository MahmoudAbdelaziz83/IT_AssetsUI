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


  //
 saveAll() {
  if (!this.assets.length) return;

  if (this.isEditMode) {
    this.service.update(this.assets[0]).subscribe({
      next: () => {
        this.toastr.success('Updated successfully ✅');
        this.resetForm();
        this.loadSavedAssets(this.selectedType);
      },
      error: () => {
        this.toastr.error('Update failed ❌');
      }
    });
  } else {
    this.service.save(this.assets).subscribe({
      next: () => {
        this.toastr.success('Saved successfully ✅');
        this.resetForm();
        this.loadSavedAssets(this.selectedType);
      },
      error: () => {
        this.toastr.error('Save failed ❌');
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
  }
