import Component from '@glimmer/component';

export default class OrgaanTableComponent extends Component {
  columns = [
    { key: 'naam', label: 'Orgaan', isSortable: true },
    {
      key: 'classificatie',
      label: 'Type',
      isSortable: true,
      resourcesPath: 'classificatie.label',
    },
    { key: 'aantalLeden', label: 'Aantal leden', isSortable: false },
    { key: 'deactivatedAt', label: 'Einddatum', isSortable: true },
    { key: 'status', label: 'Status orgaan', isSortable: false },
  ];
}
