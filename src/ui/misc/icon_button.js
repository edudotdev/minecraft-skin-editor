import { css, html, LitElement } from "lit";

class IconButton extends LitElement {
  static styles = css`
    :host {
      --icon-color: white;
      --icon-height: 1.75rem;

      display: block;
      cursor: pointer;
      user-select: none;
      margin-bottom: 0.375rem;
      border-radius: 0.25rem;
      border-width: 1px;
      border-color: #232428;
      border-bottom-color: #1e2326;
      background-color: #1e293b;
    }

    :host(:hover) {
      --icon-color: #f5f8cc;
    }

    :host([active=true]), :host(:active) {
      --icon-color: #aaaaaa;
      margin-top: 0.125rem;
      margin-bottom: 0.25rem;
    }

    :host([disabled]) {
      --icon-color: #565758;
      margin-bottom: 0.375rem;
      margin-top: 0px;
      background-color:rgba(30, 41, 59, 0.39);
      cursor: initial
    }

    button {
      all: unset;
      display: block;
      width: 100%;
      padding: 0.25rem;
      padding-top: 0.5rem;
      padding-bottom: 0.5rem;
      box-sizing: border-box;
    }

    ncrs-icon {
      height: var(--icon-height);
      width: auto;
      display: block;
    }
  `

  static properties = {
    icon: {reflect: true},
  }

  constructor(icon = undefined, callback = undefined) {
    super();

    if (icon) {
      this.icon = icon;
    }
    this.callback = callback;
  }

  render() {
    return html`
      <button part="button" @click="${this.callback}">
        <ncrs-icon part="icon" icon=${this.icon} color="var(--icon-color)"></ncrs-icon>
      </button>`
  }
}

customElements.define("ncrs-icon-button", IconButton);

export default IconButton;