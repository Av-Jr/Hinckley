const AWS_BASE = "https://trmain-assets.s3.ap-south-1.amazonaws.com/";

export const aV = (file) => {
    return `${AWS_BASE}${file}.mp4`;
};