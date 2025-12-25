import { colors } from '@/constants/theme'
import { ScreenWrapperProps } from '@/constants/types'
import React from 'react'
import { Dimensions, ImageBackground, Platform, StatusBar, StyleSheet, View } from 'react-native'

const {height} = Dimensions.get('window')

const ScreenWrapper = ({ children, style, isModal, showPattern, bgOpacity }: ScreenWrapperProps) => {

  let paddingTop = Platform.select({
    ios: isModal ? height * 0.02 : height * 0.06,
    android: isModal ? 45 : 40,
  })

  let paddingBottom = isModal ? height * 0.02 : 0

  return (
    <ImageBackground
    source={require('../assets/images/bgPattern.png')}
    style={{
        flex: 1,
        backgroundColor: isModal ? colors.white : colors.neutral900,
    }}
    imageStyle ={{opacity: showPattern? bgOpacity : 0}}
    >
    <View
    style={{
        flex: 1,
        paddingTop,
        paddingBottom,
        ...style,
    }}
    >

     <StatusBar
     barStyle="light-content"
     backgroundColor={"transparent"}
     />
      {children}
     </View>
    </ImageBackground>
  )
}

export default ScreenWrapper

const styles = StyleSheet.create({})