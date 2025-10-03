import { css, html, LitElement } from "lit";
import { SKIN_LOOKUP_URL } from "../../../../constants";

class MinecraftImport extends LitElement {
  static properties = {
    _processing: {type: Boolean, state: true}
  }

  static styles = css`
    form {
      display: flex;
      flex-direction: column;
    }

    input {
      font-size: medium;
      margin-bottom: 0.25rem;
      box-sizing: border-box;
      color: white;
      background-color: #020617;
      border-style: solid;
      border-width: 0px;
      border-radius: 4px;
      box-shadow: 0 0 0 2px #1e293b inset;
      padding: 0.75rem;
      outline: none;
    }

    ncrs-button {
      position: relative;
      text-align: center;
      font-size: large;
      font-weight: bold;
      box-shadow: none;
      border: none;
    }
    ncrs-button::part(button):hover {
      background-color:rgb(27, 200, 27);
    }

    ncrs-button::part(button) {
      padding-top: 0.75rem;
      padding-bottom: 0.75rem;
      background-color: #00AA00;
      box-shadow: none;
      border: none;
      color: #1e293b;
      font-weight: bold;
      transition: background-color .3s ease;
    }
  `

  constructor(ui) {
    super();

    this.ui = ui;
    this.editor = this.ui.editor;
    this.input = this._createInput();
  }

  render() {
    return html`
      <form @submit=${this._formSubmit}>
        ${this.input}
        <ncrs-button ?disabled=${this._processing} @click=${this._buttonSubmit}>
          ${this._processing ? "Processing..." : "Import Skin by Username" }
        </ncrs-button>
      </form>
    `;
  }

  _createInput() {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "type some username here...";

    return input;
  }

  _formSubmit(event) {
    event.preventDefault();
    this._loadSkin();
  }

  _buttonSubmit() {
    this._loadSkin();
  }

  _loadSkin() {
    this._processing = true;
    const url = this.ui.skinLookupURL() + "/" + encodeURI(this.input.value);

    fetch(url).then(res => {
      res.blob().then(blob => {
        if (blob.type === "image/png") {
          this.editor.addLayerFromFile(blob);
        }
        this._processing = false;
      }, () => {
        this._processing = false;
      })
    }, () => {
      this._processing = false;
    })
  }
}

customElements.define("ncrs-import-minecraft", MinecraftImport);

export default MinecraftImport;