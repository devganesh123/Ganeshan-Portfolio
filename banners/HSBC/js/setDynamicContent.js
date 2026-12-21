// JS to set banners content to dynamic content loaded from DoubleClick

// create var to provide easy access to dynamic data
var _dynamicData = {};

//console.log("Hoxton ready!");
hoxton.timeline = Creative.tl;

// Define the function that should fire when the Ad Server is ready and assets are preloaded
hoxton.isInitialized = setDynamicContent;

/*
* Function sets any dynamic content
*/
function setDynamicContent()
{
    console.log("--------------setDynamicContent()---------------");

    container.style.display = "none";

    // for shorthand references to state object
    _dynamicData = hoxton.getState();

    // set copy content - not needed due to DOM (as long as hoxton.json var names match html element ids)
    /*
    copyHeadline.innerHTML = _dynamicData.copy_headline;
    copySubline.innerHTML = _dynamicData.copy_subline;
    */

    // need to force this incase Create image has been loaded previously
    card.src = _dynamicData.card;

    setDynamicNonDomData();

    //Creative.setExitURL( _dynamicData.exit_url );

    //checkFontsLoaded(['myriad-pro'],Creative.startAd)
    Creative.startAd();
}


/*
* Set any dynamic data that Hoxton can not update by targeting a DOM element
*/                               
function setDynamicNonDomData()
{
   
}

