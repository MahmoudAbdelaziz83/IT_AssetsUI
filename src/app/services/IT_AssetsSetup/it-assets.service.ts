import { Injectable } from '@angular/core';
import { ITAssetsModel } from '../../models/IT_AssetsModel';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ItAssetsService {

  private api = environment.apiBaseUrl;
  private ctrl = environment.itAssets;

  constructor(private http: HttpClient) { }

  getAll(assetType?: number) {
    let url = `${this.api}/${this.ctrl.base}/${this.ctrl.getAll}`;

    if (assetType) {
      url += `?assetType=${assetType}`;
    }

    return this.http.get<ITAssetsModel[]>(url);
  }

save(models: ITAssetsModel[]): Observable<any> {
  return this.http.post(
    `${this.api}/${this.ctrl.base}/${this.ctrl.save}`,
    models
  );
}
  update(model: ITAssetsModel): Observable<any> {
    return this.http.put(
      `${this.api}/${this.ctrl.base}/${this.ctrl.update}`,
      model
    );
  }

  delete(id: number): Observable<any> {
    return this.http.delete(
      `${this.api}/${this.ctrl.base}/${this.ctrl.delete}/${id}`
    );
  }}
