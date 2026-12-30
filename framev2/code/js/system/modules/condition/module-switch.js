import { validateCondition, executeCondition, validateCases } from "../../../core/api/conditions.js"
/* format */

/*
    default can be omitted


    {
        module: "moduleSwitch",
        data: {
            cases: [
                {
                    type: "anyTag",
                    condition: ["test_a"],
                    modules:[
                    ]
                },
                {
                    type: "anyTag",
                    condition: ["test_b"],
                    modules:[
                    ]
                },
                {
                    type: "default",
                    modules:[
                    ]
                }
            ]
        }
    },

*/
function moduleSwitch(oData) {

    if (!validateCases(oData)) {
        console.error("No valid cases found.");
        return false;
    }

    const cases = oData.cases;

    for (const c of cases) {

        // do we have a default
        if(c.type.toLowerCase() == 'default') {
            return c.modules;
        }

        if(executeCondition(c)) {
            return c.modules;
        }
    }

    return [];
}

export { moduleSwitch }