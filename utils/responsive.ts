import { Dimensions, PixelRatio } from 'react-native';

// Get device dimensions
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Default guideline sizes for responsive design
const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

// Scale functions for responsive design
const scale = (size: number) => (SCREEN_WIDTH / guidelineBaseWidth) * size;
const verticalScale = (size: number) => (SCREEN_HEIGHT / guidelineBaseHeight) * size;
const moderateScale = (size: number, factor: number = 0.5) => 
  size + (scale(size) - size) * factor;

// Font scale function
const fontScale = (size: number) => {
  const newSize = scale(size);
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Responsive width and height percentages
const widthPercentage = (percentage: number) => {
  return (SCREEN_WIDTH * percentage) / 100;
};

const heightPercentage = (percentage: number) => {
  return (SCREEN_HEIGHT * percentage) / 100;
};

// Device type detection
const isTablet = () => {
  const aspectRatio = SCREEN_WIDTH / SCREEN_HEIGHT;
  return (
    (SCREEN_WIDTH >= 768 && SCREEN_HEIGHT >= 768) ||
    aspectRatio > 1.6 // Typical phone aspect ratio is around 1.7-1.8
  );
};

const isSmallDevice = () => SCREEN_WIDTH < 375;
const isLargeDevice = () => SCREEN_WIDTH >= 414;

export {
    fontScale, heightPercentage, isLargeDevice, isSmallDevice, isTablet, moderateScale, scale, SCREEN_HEIGHT, SCREEN_WIDTH, verticalScale, widthPercentage
};
