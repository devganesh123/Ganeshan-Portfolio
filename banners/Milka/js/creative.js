// config settings
var container = getById("container");
var logo = getById("logo");
var monopolyAnimation, adWidth, adHeight;
var numberOfFrames;

// exit
var exitBtn     = getById("exit_btn");
var _exitURL    = "https://www.google.com";

// Create and provide timeline to Hoxton
var Creative = {

    tl: gsap.timeline( { defaults: { ease:"none" , duration: 0.5 } } ),

    setExitURL: function( strURL )
    {
        _exitURL = strURL;
    },

    onExit: function( e ) 
    {
        hoxton.exit( "Exit" , _exitURL );
    },

    onBannerStart: function() 
    {
        console.log("Creative.onBannerStart()");
    },

    onBannerComplete: function() 
    {
        console.log("Creative.onBannerComplete()");
    },

    jumpToEndFrame: function() 
    {
        Creative.tl.pause();
        Creative.tl.seek( "end", false);
        gsap.to(btn_replay,{display:"none"});
    },

    checkIsBackup: function() 
    {
        return ( window.location.href.indexOf( 'hoxtonBackup' ) >= 0 ) ? true : false;
    },

    startAd: function() 
    {
        Creative.createButtons();
        Creative.displayBanner();
        Creative.setUpTimeline();

        Creative.init();
        Creative.checkIsBackup() ? Creative.jumpToEndFrame() : null;
    },

    createButtons: function()
    {
        exitBtn.addEventListener( "click" , Creative.onExit , false );
    },

    setUpTimeline: function()
    {
        Creative.tl.eventCallback("onStart", Creative.onBannerStart);
        Creative.tl.eventCallback("onComplete", Creative.onBannerComplete);
    },

    displayBanner: function()
    {
        gsap.to(loading_content,{display:"none"});
        gsap.to(container,{display:"block"});
    },

    init: function()
    {   
    adWidth = Number(_dynamicData.adSize.width);
    adHeight = Number(_dynamicData.adSize.height);
    monopolyAnimation = _dynamicData.monopolyAnimation;
    numberOfFrames = _dynamicData.numberOfFrames;

    Creative.tl
    .addLabel("reset", 0.001)
    .set("#logoContainer, #headlineContainer, #cta", {opacity: 0}, "reset")

    .addLabel("frame1", 0.25)
        .to(".right_hand", {duration: 0.7, repeat: 30, yoyo: true, rotate: 15, x: 3, y: 3}, "frame1")
        .to(".left_hand", {duration: 0.7, repeat: 30, yoyo: true, rotate: -15, x: 3, y: 3}, "frame1")
        .to(".animate", {duration: 0.5, opacity: 1, stagger: 0.7}, "frame1")
        if(monopolyAnimation == "true"){
            Creative.tl
            .to(["#monopolyLogo", "#milkaLogo"], {duration: 0.25, scale: 1.05, repeat: 3, yoyo: true}, "frame1+=2")
        }
        if(numberOfFrames == "2"){
            Creative.tl
            .addLabel("frame2", ">+2")
            .to("#headlineContainer", {duration: 0.5, opacity: 0}, "frame2")
            .set("#headlineContainer_frame2", {display: "flex"}, "frame2+=0.5")
            .fromTo("#headlineContainer_frame2", {opacity: 0}, {duration: 0.8, opacity: 1, ease: "power2.out"}, "frame2+=0.5")
        } else {
            Creative.tl
            .set("#headlineContainer_frame2", {display: "none"}, "reset")
        }

    Creative.tl.addLabel("end", ">");
    }
};

function getById(eleID) 
{
    return document.getElementById(eleID);
}