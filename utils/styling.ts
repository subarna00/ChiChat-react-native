import { Dimensions, PixelRatio } from 'react-native';

export const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

const [shortDimension, longDimension] = [SCREEN_WIDTH, SCREEN_HEIGHT].sort((a, b) => a - b);

const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

export const scale = (size: number) => {
  return  Math.round(PixelRatio.roundToNearestPixel((shortDimension / guidelineBaseWidth) * size));
};

export const verticalScale = (size: number) => {
  return  Math.round(PixelRatio.roundToNearestPixel((longDimension / guidelineBaseHeight) * size));
};

export const moderateScale = (size: number, factor = 0.5) => {
  return size + (scale(size) - size) * factor;
};