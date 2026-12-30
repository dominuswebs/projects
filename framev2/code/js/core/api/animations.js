const animations = {
    play: (elem) => {
        const video = elem.querySelector("video")
        video.pause()
        video.currentTime = 0 // reset video
        video.play()
    },
    pause: (elem) => {
        const video = elem.querySelector("video")
        video.pause()
    },
    hide: (elem) => {
        elem.style.visibility = "hidden"
        elem.style.opacity = 0
        elem.style.transition = `opacity 0ms, visibility 0ms`
    },
    show: (elem) => {
        elem.style.visibility = "visible"
        elem.style.opacity = 1
        elem.style.transition = `opacity 0ms, visibility 0ms`
    },
    fadeIn: (elem, duration = 1000) => {
        elem.style.transition = `opacity ${duration}ms ease-out, visibility ${duration}ms ease-out`
        elem.style.visibility = "visible"
        elem.style.opacity = 1
    },
    fadeOut: (elem, duration = 1000) => {
        elem.style.transition = `opacity ${duration}ms ease-in, visibility ${duration}ms ease-in`
        elem.style.opacity = 0
        elem.style.visibility = "hidden"
    },
    slideUp: (elem) => {
        elem.style.transform = `translateY(-50%)`;
        elem.style.transition = "transform 500ms ease-in-out";
    },
    slideDown: (elem) => {
        elem.style.transform = `translateY(0%)`;
        elem.style.transition = "transform 500ms ease-in-out";
    },
    scaleUp: (elem) => {
        elem.style.transform = `scale(100%)`;
        elem.style.transition = "transform 300ms ease-in-out";
    },
    scaleDown: (elem) => {
        elem.style.transform = `scale(0%)`;
        elem.style.transition = "transform 300ms ease-in-out";
    }
}

function getAnimation(animation) {
    return animations[animation]
}

export { getAnimation }
