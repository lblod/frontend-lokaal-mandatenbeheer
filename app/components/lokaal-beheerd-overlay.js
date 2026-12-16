import Component from '@glimmer/component';

import { action } from '@ember/object';
import { service } from '@ember/service';
import { tracked } from '@glimmer/tracking';

export default class LokaalBeheerdOverlayComponent extends Component {
  @service currentSession;
  @service router;
  @tracked acceptedUrl;

  get modalOpen() {
    return (
      Boolean(this.currentSession.group?.isLokaalBeheerd) &&
      !this.currentSession.isLokaalBeheerd &&
      this.acceptedUrl !== this.router.currentURL
    );
  }

  @action
  accept() {
    this.acceptedUrl = this.router.currentURL;
  }
}
