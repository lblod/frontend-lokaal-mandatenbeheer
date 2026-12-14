import StaticFieldService from '@lblod/ember-advanced-table/services/static-field';

export default class OrgaanTableFieldService extends StaticFieldService {
  static CONTEXT = 'orgaan';

  staticFields = [
    {
      key: 'naam',
      context: OrgaanTableFieldService.CONTEXT,
      label: 'Orgaan',
      order: 0,
      isDefault: true,
      isSortable: true,
      isFixed: true,
    },
    {
      key: 'classificatie',
      context: OrgaanTableFieldService.CONTEXT,
      label: 'Type',
      order: 1,
      isDefault: true,
      isSortable: true,
      resourcesPath: 'classificatie.label',
    },
    {
      key: 'aantalLeden',
      context: OrgaanTableFieldService.CONTEXT,
      label: 'Aantal leden',
      order: 2,
      isDefault: true,
      isSortable: false,
    },
    {
      key: 'deactivatedAt',
      context: OrgaanTableFieldService.CONTEXT,
      label: 'Einddatum',
      order: 3,
      isDefault: true,
      isSortable: true,
    },
    {
      key: 'status',
      context: OrgaanTableFieldService.CONTEXT,
      label: 'Status orgaan',
      order: 4,
      isDefault: true,
      isSortable: false,
    },
  ];
}
