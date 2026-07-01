
/*

    "in" keyword:

*/


type Image = {
    width: number,
    height: number,
    size: number // in MBs
};

type Video = {
    frame_rate: number,
    duration: number, // seconds
    aspect_ratio: string,
    size: number // in MBs
};

type Media = Image | Video;


const myPhoto: Media = {
    width: 400,
    height: 400,
    size: 5
};


function printMediaDetails(file: Media) {
    if ("width" in file) {
        // If "width" property is in the argument

        console.log(`This is an image with width: ${file.width} & height: ${file.height}`);
    } else {
        // Else, this is a vide

        console.log(`This is a video of duration: ${file.duration}s & size: ${file.size} MBs`);
    }
}

printMediaDetails(myPhoto);