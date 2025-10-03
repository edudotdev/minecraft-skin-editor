import { css, html, LitElement, nothing } from "lit";

class Button extends LitElement {
  static styles = css`
    :host {
      --text-color: white;
      --text-color-hover: #ccc;
      --text-color-pressed: #aaa;
      --text-color-active: #6366f1;
      --text-color-disabled: #565758;
      display: block;
    }

    button {
      all: unset;
      display: block;
      width: 100%;
      height: auto;
      cursor: pointer;
      user-select: none;
      border-radius: 0.25rem;
      border-width: 1px;
      border-color: rgb(35, 36, 40) rgb(35, 36, 40) rgb(30, 35, 38);
      background-color: #0f172a;
      box-shadow: #1e293b 0px 0px 0px 1px inset;
      box-sizing: border-box;

      margin-bottom: 0.375rem;
      color: var(--text-color);
    }

    button:not(:disabled):hover {
      --text-color: var(--text-color-hover);
      box-shadow: #334155 0px 0px 0px 1px inset;
    }

    button:active:not(:disabled) {
      --text-color: var(--text-color-pressed);
      background-color: #334155;
      margin-top: 0.125rem;
      margin-bottom: 0.25rem;
    }

    :host([active]) button {
      --text-color: var(--text-color-active);
      background-color: #1e293b;
    }

    button:focus-visible {
      outline: 1px white solid;
    }

    button:disabled {
      --text-color: var(--text-color-disabled);
      background-color:rgba(15, 23, 42, 0.3);
      box-shadow:rgba(30, 41, 59, 0.48)  0px 0px 0px 1px inset;
      cursor: initial
    }
  `

  static properties = {
    active: {type: Boolean, reflect: true},
    disabled: {type: Boolean, reflect: true},
  }

  render() {
    return html`
      <button part="button" ?disabled=${this.disabled}>
        <slot></slot>
      </button>
    `
  }
}

customElements.define("ncrs-button", Button);

export default Button;