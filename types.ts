// Auth Types
export interface AuthResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  ".issued": string;
  ".expires": string;
}

export interface AuthError {
  error: string;
  error_description?: string;
}

// Common Response Wrapper
export interface ApiResponse<T> {
  status: number;
  message: string;
  data?: T[];
}

// Data Models based on API specs

export interface ContQuayVolume {
  reportDate: string;
  companyId: number | string;
  classId: number | string;
  originId: number | string;
  containerWeight: number;
  containerTEU: number;
  handlingMethodId: string;
  finishDate: string;
  shipId: string;
  shipOperatorId: string;
  containerOperatorId: string;
}

export interface ContGateVolume {
  reportDate: string;
  companyId: number | string;
  originId: number | string;
  containerWeight: number;
  containerTEU: number;
  handlingMethodId: string;
  finishDate: string;
  containerOperatorId: string;
}

export interface BulkQuayVolume {
  reportDate: string;
  finishDate: string;
  companyId: number | string;
  shipId: string;
  shipAgentId: string;
  cargoTypeId: number | string;
  cargoCategoryId: number | string;
  handlingMethodId: string;
  shipClassId: number | string;
  bulkOriginId: number | string;
  bulkWeight: number;
}

export interface BulkGateVolume {
  reportDate: string;
  finishDate: string;
  companyId: number | string;
  cargoTypeId: number | string;
  cargoCategoryId: number | string;
  handlingMethodId: string;
  bulkOriginId: number | string;
  bulkWeight: number;
  customerCode: string;
}

export interface ROROQuayVolume {
  reportDate: string;
  finishDate: string;
  companyId: number | string;
  shipId: string;
  shipAgentId: string;
  cargoTypeId: number | string;
  cargoCategoryId: number | string;
  handlingMethodId: string;
  shipClassId: number | string;
  cargoOriginId: number | string;
  quantity: number;
  weight: number;
}

export interface ROROGateVolume {
  reportDate: string;
  companyId: number | string;
  finishDate: string;
  customerId: number | string;
  cargoTypeId: number | string;
  cargoCategoryId: number | string;
  handlingMethodId: string;
  cargoOriginId: number | string;
  quantity: number;
  weight: number;
}

export interface ShipDetail {
  reportDate: string;
  shipId: string;
  shipIMO: string;
  shipFullName: string;
  shipGroup: string;
  flagState: string;
  shipLOA: number;
  shipBeam: number;
  shipGRT: number;
  shipType: string;
  shipDWT: number;
  shipOwner: string;
  createdDate: string;
  modifiedDate: string;
}

export interface Origin {
  reportDate: string;
  originId: number | string;
  originName: string;
  createdDate: string;
  modifiedDate: string;
}

export interface ClassModel {
  reportDate: string;
  classId: number | string;
  className: string;
  createdDate: string;
  modifiedDate: string;
}

export interface HandlingMethod {
  reportDate: string;
  handlingMethodId: string;
  handlingMethodName: string;
  createdDate: string;
  modifiedDate: string;
}

export interface CargoType {
  reportDate: string;
  cargoTypeId: number | string;
  cargoTypeName: string;
  createdDate: string;
  modifiedDate: string;
}

export interface CargoCategory {
  reportDate: string;
  cargoTypeId: number | string;
  cargoParentId: number | string;
  cargoId: number | string;
  cargoName: string;
  modifiedDate: string;
  createdDate: string;
}

export interface Customer {
  reportDate: string;
  customerCode: string | number;
  customerNameVN: string;
  customerNameEN: string;
  customerTaxCode: string;
  customerPhoneNum: string;
  customerAddress: string;
  customerEmail: string;
  isCarrier: boolean | number;
  isAgent: boolean | number;
  customerStatus: string | number;
  isDeleted: boolean | number;
  createdDate: string;
  modifiedDate: string;
}

// Navigation / App State Types
export type ReportType = 
  | 'contQuay' | 'contGate' 
  | 'bulkQuay' | 'bulkGate' 
  | 'roroQuay' | 'roroGate'
  | 'shipDetails' | 'origins' | 'class' 
  | 'handlingMethod' | 'cargoType' | 'cargoCategory' | 'customers';