import ScreenWrapper from '@/components/screenWrapper'
import Typo from '@/components/Typo'
import { colors } from '@/constants/theme'
import React from 'react'
import { StyleSheet } from 'react-native'

const Register = () => {
  return (
    <ScreenWrapper>
      <Typo size={23} color={colors.white} fontWeight='bold' >Register</Typo>
    </ScreenWrapper>
  )
}

export default Register

const styles = StyleSheet.create({})