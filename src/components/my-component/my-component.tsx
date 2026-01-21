import {Component, Host, h} from '@stencil/core';

@Component({
  tag: 'my-component',
  shadow: true,
  formAssociated: true
})
export class MyComponent {
  render() {
    return (
      <Host>yay</Host>
    )
  }
}
