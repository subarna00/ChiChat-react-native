import { colors, radius } from '@/constants/theme'
import { ButtonProps } from '@/constants/types'
import { verticalScale } from '@/utils/styling'
import React from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native'
import Loading from './Loading'

const Button = ({ style, onPress, children, loading =false}: ButtonProps) => {

    if(loading) {
        return (
            <View style={[styles.button, style, {backgroundColor:"transparent"}]}>
                <Loading  />
            </View>
        )
    }

  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress} disabled={loading}>
      {children}
    </TouchableOpacity>
  )
}

export default Button

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.primary,
        height: verticalScale(56),
        borderRadius: radius.full,
        borderCurve: 'continuous',
        alignItems: 'center',
        justifyContent: 'center',
    }
})