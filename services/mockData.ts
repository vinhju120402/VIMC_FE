import { 
  ContQuayVolume, ContGateVolume, BulkQuayVolume, BulkGateVolume, 
  ROROQuayVolume, ROROGateVolume, ShipDetail, Customer,
  Origin, ClassModel, HandlingMethod, CargoType, CargoCategory
} from '../types';

export const generateContQuayData = (count: number): ContQuayVolume[] => {
  return Array.from({ length: count }).map((_, i) => ({
    reportDate: `202501${String(i + 1).padStart(2, '0')}`,
    companyId: 101,
    classId: i % 2 === 0 ? 1 : 2,
    originId: 1,
    containerWeight: Math.floor(Math.random() * 500) + 20,
    containerTEU: Math.floor(Math.random() * 50) + 1,
    handlingMethodId: i % 2 === 0 ? "NTAU" : "XTAU",
    finishDate: `202501${String(i + 1).padStart(2, '0')}`,
    shipId: `SHIP${100 + i}`,
    shipOperatorId: `SHIPOPS${700 + i}`,
    containerOperatorId: `CONTOPS${100 + i}`
  }));
};

export const generateContGateData = (count: number): ContGateVolume[] => {
  return Array.from({ length: count }).map((_, i) => ({
    reportDate: `202501${String(i + 1).padStart(2, '0')}`,
    companyId: 101,
    originId: 1,
    containerWeight: Math.floor(Math.random() * 500) + 20,
    containerTEU: Math.floor(Math.random() * 50) + 1,
    handlingMethodId: "HBAI",
    finishDate: `202501${String(i + 1).padStart(2, '0')}`,
    containerOperatorId: `CONTOPS${100 + i}`
  }));
};

export const generateBulkQuayData = (count: number): BulkQuayVolume[] => {
  return Array.from({ length: count }).map((_, i) => ({
    reportDate: `202510${String(i + 1).padStart(2, '0')}`,
    finishDate: `202510${String(i + 1).padStart(2, '0')}`,
    companyId: 101,
    shipId: `SHIP${200 + i}`,
    shipAgentId: `AGENT${800 + i}`,
    cargoTypeId: 1234,
    cargoCategoryId: 5678,
    handlingMethodId: "NTAU",
    shipClassId: 1,
    bulkOriginId: 1,
    bulkWeight: Math.floor(Math.random() * 5000) + 1000,
  }));
};

export const generateBulkGateData = (count: number): BulkGateVolume[] => {
  return Array.from({ length: count }).map((_, i) => ({
    reportDate: `202510${String(i + 1).padStart(2, '0')}`,
    finishDate: `202510${String(i + 1).padStart(2, '0')}`,
    companyId: 101,
    cargoTypeId: 1234,
    cargoCategoryId: 5678,
    handlingMethodId: "XBAI",
    bulkOriginId: 1,
    bulkWeight: Math.floor(Math.random() * 5000) + 1000,
    customerCode: `CSTM${1234 + i}`
  }));
};

export const generateRoroQuayData = (count: number): ROROQuayVolume[] => {
  return Array.from({ length: count }).map((_, i) => ({
    reportDate: `202510${String(i + 1).padStart(2, '0')}`,
    finishDate: `202510${String(i + 1).padStart(2, '0')}`,
    companyId: 101,
    shipId: `RORO${300 + i}`,
    shipAgentId: `AGENT${900 + i}`,
    cargoTypeId: 300,
    cargoCategoryId: 301,
    handlingMethodId: "LAYN",
    shipClassId: 1,
    cargoOriginId: 1,
    quantity: Math.floor(Math.random() * 200) + 10,
    weight: Math.floor(Math.random() * 8000) + 2000,
  }));
};

export const generateRoroGateData = (count: number): ROROGateVolume[] => {
  return Array.from({ length: count }).map((_, i) => ({
    reportDate: `202510${String(i + 1).padStart(2, '0')}`,
    companyId: 101,
    finishDate: `202510${String(i + 1).padStart(2, '0')}`,
    customerId: `CSTM${4567 + i}`,
    cargoTypeId: 1234,
    cargoCategoryId: 1234,
    handlingMethodId: "LAYN",
    cargoOriginId: 1234,
    quantity: 100,
    weight: 5000.0
  }));
};

export const mockShipDetails: ShipDetail[] = [
  {
    reportDate: "2025-10-06",
    shipId: "1234",
    shipIMO: "9876543",
    shipFullName: "Tàu Tây Sơn 4",
    shipGroup: "Đội tàu hàng rời trọng tải 10.000 - 20.000 DWT",
    flagState: "Việt Nam",
    shipLOA: 150,
    shipBeam: 25,
    shipGRT: 14000,
    shipType: "Hàng rời",
    shipDWT: 15000,
    shipOwner: "VIMC",
    createdDate: "2023-01-01",
    modifiedDate: "2023-10-01"
  },
  {
    reportDate: "2025-10-06",
    shipId: "5678",
    shipIMO: "1234567",
    shipFullName: "Morning Star",
    shipGroup: "Container Feeder",
    flagState: "Panama",
    shipLOA: 200,
    shipBeam: 30,
    shipGRT: 24000,
    shipType: "Hàng container",
    shipDWT: 25000,
    shipOwner: "MSC",
    createdDate: "2023-02-01",
    modifiedDate: "2023-11-01"
  }
];

export const mockCustomers: Customer[] = [
  {
      reportDate: "2025-10-05",
      customerCode: "1001",
      customerNameVN: "Cong Ty TNHH ABC",
      customerNameEN: "Company ABC",
      customerTaxCode: "0101234567",
      customerPhoneNum: "0101234567",
      customerAddress: "123 Le Loi, HCMC",
      customerEmail: "contact@abc.com",
      isCarrier: 1,
      isAgent: 0,
      customerStatus: 1,
      isDeleted: 0,
      createdDate: "2023-01-10",
      modifiedDate: "2025-09-30"
  },
  {
      reportDate: "2025-10-05",
      customerCode: "1002",
      customerNameVN: "Logistics XYZ",
      customerNameEN: "XYZ Logistics",
      customerTaxCode: "0987654321",
      customerPhoneNum: "0987654321",
      customerAddress: "456 Nguyen Hue, Hanoi",
      customerEmail: "info@xyz.com",
      isCarrier: 0,
      isAgent: 1,
      customerStatus: 1,
      isDeleted: 0,
      createdDate: "2023-03-15",
      modifiedDate: "2025-08-20"
  }
];

export const mockOrigins: Origin[] = [
  { 
    reportDate: '2025-10-06', 
    originId: 1, 
    originName: 'Ngoại',
    createdDate: '2023-01-01',
    modifiedDate: '2023-01-01'
  }
];

export const mockClass: ClassModel[] = [
  { 
    reportDate: '2025-10-06', 
    classId: 1, 
    className: 'Nhập',
    createdDate: '2023-01-01',
    modifiedDate: '2023-01-01'
  }
];

export const mockHandling: HandlingMethod[] = [
  { 
    reportDate: '2025-10-06', 
    handlingMethodId: 'NTAU', 
    handlingMethodName: 'Nhập hàng từ tàu lên kho bãi',
    createdDate: '2023-01-01',
    modifiedDate: '2023-01-01'
  }
];

export const mockCargoType: CargoType[] = [
  { 
    reportDate: '2025-10-06', 
    cargoTypeId: 'CRGTYPE1', 
    cargoTypeName: 'Hàng container',
    createdDate: '2023-01-01',
    modifiedDate: '2023-01-01'
  }
];

export const mockCargoCategory: CargoCategory[] = [
  { 
    reportDate: '2025-10-06', 
    cargoId: 1234, 
    cargoParentId: 123, 
    cargoTypeId: 12345, 
    cargoName: 'Hàng sắt thép',
    createdDate: '2023-01-01',
    modifiedDate: '2023-01-01'
  }
];