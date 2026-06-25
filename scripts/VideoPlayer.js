const rootSelector = '[data-js-video-player]'

class VideoPlayer {
    selectors = {
        root: rootSelector,
        playButton: '[data-js-video-player-play-button]',
        panel: '[data-js-video-player-panel]',
        video: '[data-js-video-player-video]',
        playbackTime: '[data-js-video-player-duration]'
    }
    stateClasses = {
        isActive: 'is-active'
    }
    constructor(rootElement) {
        this.rootElement = rootElement
        this.videoElement = this.rootElement.querySelector(this.selectors.video)
        this.panelElement = this.rootElement.querySelector(this.selectors.panel)
        this.playButtonElement = this.rootElement.querySelector(this.selectors.playButton)
        this.playbackTimeElement = this.rootElement.querySelector(this.selectors.playbackTime)

        this.bindEvents()
    }

    calculatePlaybackTime = () =>{
        this.playbackTimeElement.textContent = Math.floor(this.videoElement.duration) / 60
    }

    onPlayButtonClick = () => {
        this.videoElement.play()
        this.videoElement.controls = true
        this.panelElement.classList.remove(this.stateClasses.isActive)
    }

    onVideoPause = () => {
        this.videoElement.controls = false
        this.panelElement.classList.add(this.stateClasses.isActive)
    }
    bindEvents() {
        this.playButtonElement.addEventListener('click', this.onPlayButtonClick)
        this.videoElement.addEventListener('pause', this.onVideoPause)
        this.videoElement.addEventListener('loadedmetadata', this.calculatePlaybackTime);
    }
}

class VideoPlayerCollection {
    constructor() {
        this.init()
    }
    init() {
        document.querySelectorAll(rootSelector).forEach((element) => {
            new VideoPlayer(element)
        })
    }
}

export default VideoPlayerCollection