/*
* For content that can't be auto updated by IC
* This only gets called when data edits are made in the IC platform not during runtime.
*/
Creative.updateContent = function (item) {
    
    console.log("Creative.updateContent");

    _dynamicData = hoxton.getState();
    updateElements(_dynamicData);
    Creative.setExitURL( _dynamicData.exit_url );

    var ifNeedsRebuilt = false; // if we need to rebuild the timeline

    switch(item.name)
    {
        case "frme1Copy":
        case "frme2Copy":
            ifNeedsRebuilt = true;
            break;

        
        case "img_product_url":
        case "card":
            imgProduct.src = "images/noImage.png";
            ifNeedsRebuilt = true;
            break;
        
        /*
        case "img_product":
            imgProduct.src = _dynamicData.img_product;
            break;

        case "img_product_url":
            imgProduct.src = "images/noImage.png";
            attemptToLoadCSImage();
            break;
        */

        case "position_vertical":
        case "position_horizontal":
        case "brand":
            setDynamicNonDomData();
            break;


        default:
            ifNeedsRebuilt = false;
    }


    // If we need to renuild the timeline to refresh the updates in Hoxton
    if(ifNeedsRebuilt === true)// && hoxton.timeline.time() > 0.1)
    {   

        _currTime = Creative.tl.time(); // JUMPS TO PREVIOUS TIME IN TL AFTER RECTREATING TL
        Creative.tl.clear(); // clear timline
    	setDynamicContent();

        // ORIGINAL SOLUTION
        Creative.tl.clear(); // clear timline
            Creative.init(); // rebuild timeline
            Creative.tl.seek("reset");
            Creative.tl.play();
    }

}