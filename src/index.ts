import { FormParams } from "./types.js";
import Form from "./form.js";

class HexletCode {
    public static formFor(template: Record<string, string>, params: FormParams, cb: (f: Form) => void): string {
        const form = new Form(template, params);
        cb(form);
        
        return form.toString();
    }
}

export default HexletCode;