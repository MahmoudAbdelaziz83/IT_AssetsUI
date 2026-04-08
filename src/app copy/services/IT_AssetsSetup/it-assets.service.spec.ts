import { TestBed } from '@angular/core/testing';

import { ItAssetsService } from './it-assets.service';

describe('ItAssetsService', () => {
  let service: ItAssetsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ItAssetsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
