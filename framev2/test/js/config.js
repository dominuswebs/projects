var config = {
    settings: {
        daypart: 'day',
        orientation: 'portrait',
        classes: 'lto'
    },
    content: [
        // tween A
        {
            module: 'sectionContainer',
            data: {
                animationId: 'section1',
                modules: [
                    {
                        module: "textGeneric",
                        data: {
                            styles: {
                                top: 35,
                                left: 50,
                                size: 200
                            },
                            text: "Drinks",
                            classes: "headline",
                        },
                    },
                ],
            },
        },
        //tween B
        {
            module: "sectionContainer",
            data: {
                animationId: "section2",
                modules: [
                    {
                        module: "textGeneric",
                        data: {
                            styles: {
                                top: 35,
                                left: 50,
                                size: 200
                            },
                            text: "Sides",
                            classes: "headline",
                        },
                    },
                ],
            },
        },
        // Timeline
        {
            module: "timeline",
            data: {
                duration: 60,
                sync: false,
                steps: [
                    {
                        when: 5,
                        elements: {
                            section1: ["fadeIn"],
                            section2: ["fadeOut"],
                        },
                    },
                    {
                        when: 30,
                        elements: {
                            section1: ["fadeOut"],
                            section2: ["fadeIn"]
                        },
                    },
                    {
                        when: 0,
                        elements: {
                            section1: [{
                                animation:"fadeOut",
                                duration: 5000
                            }],
                            section2: [{
                                animation:"fadeIn",
                                duration: 5000
                            }]
                        },
                    },
                    {
                        when: 15,
                        elements: {
                            section1: ["fadeOut"],
                            section2: ["fadeIn"]
                        },
                    },
                ],
            },
        }
    ]
}