import React, { useState, useEffect } from 'react';
import FilterBar from './FilterBar';
import DataGrid from './DataGrid';
import { ReportType } from '../types';
import * as mockService from '../services/mockData';

interface ReportPageProps {
  type: ReportType;
  token: string;
}

const ReportPage: React.FC<ReportPageProps> = ({ type, token }) => {
  const [startDate, setStartDate] = useState('20250101');
  const [endDate, setEndDate] = useState('20250131');
  const [companyId, setCompanyId] = useState('101');
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Trigger search on mount or type change
  useEffect(() => {
    handleSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const handleSearch = async () => {
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock API Logic based on Type
    let result: any[] = [];
    switch (type) {
      case 'contQuay':
        result = mockService.generateContQuayData(15);
        break;
      case 'contGate':
        result = mockService.generateContGateData(10);
        break;
      case 'bulkQuay':
        result = mockService.generateBulkQuayData(12);
        break;
      case 'bulkGate':
        result = mockService.generateBulkGateData(8);
        break;
      case 'roroQuay':
        result = mockService.generateRoroQuayData(10);
        break;
      case 'roroGate':
        result = mockService.generateRoroGateData(6);
        break;
      case 'shipDetails':
        result = mockService.mockShipDetails;
        break;
      case 'customers':
        result = mockService.mockCustomers;
        break;
      case 'origins':
        result = mockService.mockOrigins;
        break;
      case 'class':
        result = mockService.mockClass;
        break;
      case 'handlingMethod':
        result = mockService.mockHandling;
        break;
      case 'cargoType':
        result = mockService.mockCargoType;
        break;
       case 'cargoCategory':
        result = mockService.mockCargoCategory;
        break;
      default:
        result = [];
    }
    setData(result);
    setLoading(false);
  };

  const getPageConfig = () => {
    switch (type) {
      case 'contQuay':
        return {
          title: 'Container Quay Volumes',
          columns: [
            { header: 'Report Date', accessor: 'reportDate' },
            { header: 'Company ID', accessor: 'companyId' },
            { header: 'Class ID', accessor: 'classId' },
            { header: 'Origin ID', accessor: 'originId' },
            { header: 'Weight (T)', accessor: 'containerWeight' },
            { header: 'TEU', accessor: 'containerTEU' },
            { header: 'Method', accessor: 'handlingMethodId' },
            { header: 'Finish Date', accessor: 'finishDate' },
            { header: 'Ship ID', accessor: 'shipId' },
            { header: 'Ship Op ID', accessor: 'shipOperatorId' },
            { header: 'Cont Op ID', accessor: 'containerOperatorId' },
          ]
        };
      case 'contGate':
        return {
          title: 'Container Gate Volumes',
          columns: [
            { header: 'Report Date', accessor: 'reportDate' },
            { header: 'Company ID', accessor: 'companyId' },
            { header: 'Origin ID', accessor: 'originId' },
            { header: 'Weight (T)', accessor: 'containerWeight' },
            { header: 'TEU', accessor: 'containerTEU' },
            { header: 'Method', accessor: 'handlingMethodId' },
            { header: 'Finish Date', accessor: 'finishDate' },
            { header: 'Cont Op ID', accessor: 'containerOperatorId' },
          ]
        };
      case 'bulkQuay':
        return {
          title: 'Bulk Quay Volumes',
          columns: [
            { header: 'Report Date', accessor: 'reportDate' },
            { header: 'Finish Date', accessor: 'finishDate' },
            { header: 'Company ID', accessor: 'companyId' },
            { header: 'Ship ID', accessor: 'shipId' },
            { header: 'Agent ID', accessor: 'shipAgentId' },
            { header: 'Cargo Type', accessor: 'cargoTypeId' },
            { header: 'Cargo Cat', accessor: 'cargoCategoryId' },
            { header: 'Method', accessor: 'handlingMethodId' },
            { header: 'Ship Class', accessor: 'shipClassId' },
            { header: 'Bulk Origin', accessor: 'bulkOriginId' },
            { header: 'Weight (T)', accessor: 'bulkWeight' },
          ]
        };
      case 'bulkGate':
         return {
          title: 'Bulk Gate Volumes',
          columns: [
            { header: 'Report Date', accessor: 'reportDate' },
            { header: 'Finish Date', accessor: 'finishDate' },
            { header: 'Company ID', accessor: 'companyId' },
            { header: 'Cargo Type', accessor: 'cargoTypeId' },
            { header: 'Cargo Cat', accessor: 'cargoCategoryId' },
            { header: 'Method', accessor: 'handlingMethodId' },
            { header: 'Bulk Origin', accessor: 'bulkOriginId' },
            { header: 'Weight (T)', accessor: 'bulkWeight' },
            { header: 'Customer Code', accessor: 'customerCode' },
          ]
        };
      case 'roroQuay':
        return {
          title: 'RORO Quay Volumes',
          columns: [
            { header: 'Report Date', accessor: 'reportDate' },
            { header: 'Finish Date', accessor: 'finishDate' },
            { header: 'Company ID', accessor: 'companyId' },
            { header: 'Ship ID', accessor: 'shipId' },
            { header: 'Agent ID', accessor: 'shipAgentId' },
            { header: 'Cargo Type', accessor: 'cargoTypeId' },
            { header: 'Cargo Cat', accessor: 'cargoCategoryId' },
            { header: 'Method', accessor: 'handlingMethodId' },
            { header: 'Ship Class', accessor: 'shipClassId' },
            { header: 'Origin ID', accessor: 'cargoOriginId' },
            { header: 'Quantity', accessor: 'quantity' },
            { header: 'Weight (T)', accessor: 'weight' },
          ]
        };
      case 'roroGate':
        return {
          title: 'RORO Gate Volumes',
          columns: [
            { header: 'Report Date', accessor: 'reportDate' },
            { header: 'Company ID', accessor: 'companyId' },
            { header: 'Finish Date', accessor: 'finishDate' },
            { header: 'Customer ID', accessor: 'customerId' },
            { header: 'Cargo Type', accessor: 'cargoTypeId' },
            { header: 'Cargo Cat', accessor: 'cargoCategoryId' },
            { header: 'Method', accessor: 'handlingMethodId' },
            { header: 'Origin ID', accessor: 'cargoOriginId' },
            { header: 'Quantity', accessor: 'quantity' },
            { header: 'Weight (T)', accessor: 'weight' },
          ]
        };
      case 'shipDetails':
        return {
          title: 'Ship Registry',
          columns: [
            { header: 'Report Date', accessor: 'reportDate' },
            { header: 'Ship ID', accessor: 'shipId' },
            { header: 'IMO', accessor: 'shipIMO' },
            { header: 'Name', accessor: 'shipFullName' },
            { header: 'Group', accessor: 'shipGroup' },
            { header: 'Flag', accessor: 'flagState' },
            { header: 'LOA', accessor: 'shipLOA' },
            { header: 'Beam', accessor: 'shipBeam' },
            { header: 'GRT', accessor: 'shipGRT' },
            { header: 'Type', accessor: 'shipType' },
            { header: 'DWT', accessor: 'shipDWT' },
            { header: 'Owner', accessor: 'shipOwner' },
            { header: 'Created', accessor: 'createdDate' },
            { header: 'Modified', accessor: 'modifiedDate' },
          ]
        };
      case 'origins':
        return {
            title: 'Origins',
            columns: [
                { header: 'Report Date', accessor: 'reportDate' },
                { header: 'Origin ID', accessor: 'originId' },
                { header: 'Name', accessor: 'originName' },
                { header: 'Created', accessor: 'createdDate' },
                { header: 'Modified', accessor: 'modifiedDate' },
            ]
        };
      case 'class':
        return {
            title: 'Class (Direction)',
            columns: [
                { header: 'Report Date', accessor: 'reportDate' },
                { header: 'Class ID', accessor: 'classId' },
                { header: 'Name', accessor: 'className' },
                { header: 'Created', accessor: 'createdDate' },
                { header: 'Modified', accessor: 'modifiedDate' },
            ]
        };
      case 'handlingMethod':
        return {
            title: 'Handling Methods',
            columns: [
                { header: 'Report Date', accessor: 'reportDate' },
                { header: 'Method ID', accessor: 'handlingMethodId' },
                { header: 'Name', accessor: 'handlingMethodName' },
                { header: 'Created', accessor: 'createdDate' },
                { header: 'Modified', accessor: 'modifiedDate' },
            ]
        };
      case 'cargoType':
        return {
            title: 'Cargo Types',
            columns: [
                { header: 'Report Date', accessor: 'reportDate' },
                { header: 'Type ID', accessor: 'cargoTypeId' },
                { header: 'Name', accessor: 'cargoTypeName' },
                { header: 'Created', accessor: 'createdDate' },
                { header: 'Modified', accessor: 'modifiedDate' },
            ]
        };
      case 'cargoCategory':
        return {
            title: 'Cargo Categories',
            columns: [
                { header: 'Report Date', accessor: 'reportDate' },
                { header: 'Type ID', accessor: 'cargoTypeId' },
                { header: 'Parent ID', accessor: 'cargoParentId' },
                { header: 'Cat ID', accessor: 'cargoId' },
                { header: 'Name', accessor: 'cargoName' },
                { header: 'Modified', accessor: 'modifiedDate' },
                { header: 'Created', accessor: 'createdDate' },
            ]
        };
      case 'customers':
        return {
            title: 'Customer Directory',
            columns: [
                { header: 'Report Date', accessor: 'reportDate' },
                { header: 'Code', accessor: 'customerCode' },
                { header: 'Name (VN)', accessor: 'customerNameVN' },
                { header: 'Name (EN)', accessor: 'customerNameEN' },
                { header: 'Tax Code', accessor: 'customerTaxCode' },
                { header: 'Phone', accessor: 'customerPhoneNum' },
                { header: 'Address', accessor: 'customerAddress' },
                { header: 'Email', accessor: 'customerEmail' },
                { header: 'Carrier?', accessor: (row: any) => row.isCarrier ? 'Yes' : 'No' },
                { header: 'Agent?', accessor: (row: any) => row.isAgent ? 'Yes' : 'No' },
                { header: 'Status', accessor: (row: any) => row.customerStatus === 1 ? 'Active' : 'Inactive' },
                { header: 'Deleted?', accessor: (row: any) => row.isDeleted ? 'Yes' : 'No' },
                { header: 'Created', accessor: 'createdDate' },
                { header: 'Modified', accessor: 'modifiedDate' },
            ]
        }
      default:
        // Generic fallback
        return {
          title: type.toUpperCase(),
          columns: Object.keys(data[0] || {}).map(k => ({ header: k, accessor: k }))
        };
    }
  };

  const config = getPageConfig();

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">{config.title}</h1>
      
      <FilterBar 
        startDate={startDate} setStartDate={setStartDate}
        endDate={endDate} setEndDate={setEndDate}
        companyId={companyId} setCompanyId={setCompanyId}
        onSearch={handleSearch}
        isLoading={loading}
      />

      <DataGrid 
        data={data} 
        columns={config.columns as any} 
        isLoading={loading}
        title="Detailed Records"
      />
    </div>
  );
};

export default ReportPage;