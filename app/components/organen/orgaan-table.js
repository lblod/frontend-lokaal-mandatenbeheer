import Component from '@glimmer/component';

import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { service } from '@ember/service';

import OrgaanTableFieldService from 'frontend-lmb/services/field';

export default class OrgaanTableComponent extends Component {
  context = OrgaanTableFieldService.CONTEXT;

  @service('field') fieldService;
  @service('column-configuration') columnConfigurationService;

  @tracked isColumnModalOpen = false;

  constructor(owner, args) {
    super(owner, args);

    this.fieldService.loadFields(this.context);
    this.columnConfigurationService.initialize(
      this.fieldService.availableFieldsFor(this.context),
      this.context
    );
  }

  get columns() {
    return this.columnConfigurationService.columns;
  }

  @action
  openColumnModal() {
    this.isColumnModalOpen = true;
  }

  @action
  closeColumnModal() {
    this.isColumnModalOpen = false;
  }
}
