import { Component, h } from '@stencil/core';

@Component({
  tag: 'form-associated-wrapper',
  shadow: true,
})
export class FormAssociatedWrapper {
  render() {
    return (
      <my-component name="component"></my-component>
    );
  }
}
