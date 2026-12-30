import * as Render from '../../../core/api/render.js';
import { sectionContainer } from '../modules.js';

/*

{
    module:'cycle',
    data: {
        sync:false,
        list: [
            {
                duration:'',
                element: {
                    module:'moduleImage',
                    data: {
                        position: {
                            top:0,
                            left:0
                        },
                        name:'badge-new'
                    }
                }
            },
            {
                duration:'',
                element: {
                    module:'moduleIf',
                    data: {
                        type:'isStore',
                        condition:["0000"],
                        ifTrue: [
                            {
                                module:'headline',
                                data:{
                                    position:{
                                        top:30,
                                        left:30
                                    },
                                    text:'It is true'
                                }
                            }
                        ],
                        ifFalse: [
                            {
                                module:'headline',
                                data:{
                                    position:{
                                        top:30,
                                        left:30
                                    },
                                    text:'It is false'
                                }
                            },
                            {
                                module:'headline',
                                data:{
                                    position:{
                                        top:30,
                                        left:330
                                    },
                                    text:'right'
                                }
                            }
                        ]
                    }
                },
            },
            {
                duration:'',
                element: {
                    module:'headline',
                    data:{
                        position:{
                            top:300,
                            left:30
                        },
                        text:'Itest'
                    }
                }
            },
            {
                duration:'',
                element: {
                    module:'sectionContainer',
                    data: {
                        modules: [
                            {
                                module:'moduleImage',
                                data: {
                                    position: {
                                        top:500,
                                        left:100
                                    },
                                    name:'badge-new'
                                }
                            },
                            {
                                module:'moduleImage',
                                data: {
                                    position: {
                                        top:500,
                                        left:300
                                    },
                                    name:'badge-new'
                                }
                            }
                        ]
                    }
                }
            }
        ]
    }
}

*/

// generate unique id

// prepare timeline

// wrap them all in cycle elements

// start rotation

function cycle(oData) {

    const timeline = [];

    let listItems = [];

    oData.list.forEach(e => {

        let elem = Render.executeModule(e.element);
        // if is an array, wrap all elements in a section to rotate them all at the same time
        if( Array.isArray(elem)) {
            elem = sectionContainer(
                {
                    modules:elem
                }
            );
        }

        listItems.push(elem);
    });

    console.log(listItems);
}

export { cycle };