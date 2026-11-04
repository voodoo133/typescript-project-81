import { FormParams } from "./types";
import Form from "./form";

class HexletCode {
    public static formFor(template: Record<string, string>, params: FormParams, cb: (f: Form) => void): string {
        const form = new Form(template, params);
        cb(form);
        
        return form.toString();
    }
}

export default HexletCode;