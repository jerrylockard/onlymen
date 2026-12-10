import {useEffect, useEffectEvent, useState} from 'react'
import {Pressable, View} from 'react-native'
import {Image, ImageBackground} from 'expo-image'
import {Trans, useLingui} from '@lingui/react/macro'
import * as FocusGuards from '@radix-ui/react-focus-guards'
import * as FocusScope from '@radix-ui/react-focus-scope'

import {useLoggedOutViewControls} from '#/state/shell/logged-out'
import {atoms as a, flatten, useBreakpoints, web} from '#/alf'
import {ON_PRIMARY_COLOR} from '#/alf/themes'
import {Button, ButtonText} from '#/components/Button'
import {type WelcomeModalControl} from '#/components/hooks/useWelcomeModal.shared'
import {TimesLarge_Stroke2_Corner0_Rounded as XIcon} from '#/components/icons/Times'
import {Text} from '#/components/Typography'
import {useAnalytics} from '#/analytics'

const welcomeModalBg = require('../../assets/images/welcome-modal-bg.jpg')

/**
 * Colors for the noir and gold welcome card. They are fixed, not theme colors,
 * because the card always sits on the dark welcome picture. See
 * `docs/logo.md`.
 */
const GOLD = '#C9A65E'
const GOLD_LIGHT = '#E5D3AE'
const CREAM = '#F0E4CC'
const SOFT_TEXT = 'rgba(240, 228, 204, 0.75)'

interface WelcomeModalProps {
  control: WelcomeModalControl
}

export function WelcomeModal({control}: WelcomeModalProps) {
  const {t: l} = useLingui()
  const ax = useAnalytics()
  const {requestSwitchToAccount} = useLoggedOutViewControls()
  const {gtMobile} = useBreakpoints()
  const [isExiting, setIsExiting] = useState(false)
  const [signInLinkHovered, setSignInLinkHovered] = useState(false)

  const fadeOutAndClose = (callback?: () => void) => {
    setIsExiting(true)
    setTimeout(() => {
      control.close()
      if (callback) callback()
    }, 150)
  }

  const onPresented = useEffectEvent(() => {
    ax.metric('welcomeModal:presented', {})
  })

  useEffect(() => {
    if (control.isOpen) {
      onPresented()
    }
  }, [control.isOpen])

  const onPressCreateAccount = () => {
    ax.metric('welcomeModal:signupClicked', {})
    control.close()
    requestSwitchToAccount({requestedAccount: 'new'})
  }

  const onPressExplore = () => {
    ax.metric('welcomeModal:exploreClicked', {})
    fadeOutAndClose()
  }

  const onPressSignIn = () => {
    ax.metric('welcomeModal:signinClicked', {})
    control.close()
    requestSwitchToAccount({requestedAccount: 'existing'})
  }

  FocusGuards.useFocusGuards()

  return (
    <View
      role="dialog"
      aria-modal
      style={[
        a.fixed,
        a.inset_0,
        a.justify_center,
        a.align_center,
        {zIndex: 9999, backgroundColor: 'rgba(9,9,8,0.6)'},
        web({backdropFilter: 'blur(15px)'}),
        isExiting ? a.fade_out : a.fade_in,
      ]}>
      <FocusScope.FocusScope asChild loop trapped>
        <View
          style={flatten([
            {
              maxWidth: 800,
              maxHeight: 600,
              width: '90%',
              height: '90%',
              backgroundColor: '#090908',
              borderWidth: 1,
              borderColor: 'rgba(201, 166, 94, 0.35)',
            },
            a.rounded_lg,
            a.overflow_hidden,
            a.zoom_in,
          ])}>
          <ImageBackground
            source={welcomeModalBg}
            style={[a.flex_1, a.justify_center]}
            contentFit="cover">
            {/* Darkens the top of the picture so the gold text stays readable */}
            <View
              style={[
                a.absolute,
                a.inset_0,
                web({
                  backgroundImage:
                    'linear-gradient(180deg, rgba(9,9,8,0.55) 0%, rgba(9,9,8,0.25) 55%, rgba(9,9,8,0.55) 100%)',
                }),
              ]}
            />
            <View
              style={[
                a.align_center,
                a.justify_center,
                gtMobile ? a.gap_2xl : a.gap_xl,
                gtMobile ? a.p_4xl : a.p_2xl,
              ]}>
              <Image
                accessibilityLabel="OnlyMen"
                accessibilityHint=""
                accessibilityIgnoresInvertColors
                source={require('../../assets/crest.png')}
                contentFit="contain"
                style={[
                  gtMobile
                    ? {width: 175, height: 160}
                    : {width: 140, height: 128},
                  web({filter: 'drop-shadow(0 0 24px rgba(201,166,94,0.3))'}),
                ]}
              />
              <Text
                style={[
                  gtMobile ? a.text_4xl : a.text_3xl,
                  a.font_semi_bold,
                  a.text_center,
                  {color: CREAM},
                  web({
                    backgroundImage: `linear-gradient(180deg, ${CREAM} 0%, ${GOLD_LIGHT} 45%, ${GOLD} 100%)`,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    color: 'transparent',
                    lineHeight: 1.2,
                    letterSpacing: -0.5,
                  }),
                ]}>
                <Trans>Real men.</Trans>
                {'\n'}
                <Trans>Real conversations.</Trans>
                {'\n'}
                <Trans>A space that’s ours.</Trans>
              </Text>
              <View style={[a.gap_md, a.align_center, a.pt_sm]}>
                <View style={[a.gap_xs]}>
                  <Button
                    onPress={onPressCreateAccount}
                    label={l`Create account`}
                    size="large"
                    color="primary"
                    style={{
                      width: 220,
                      backgroundColor: GOLD,
                    }}>
                    <ButtonText style={{color: ON_PRIMARY_COLOR}}>
                      <Trans>Create account</Trans>
                    </ButtonText>
                  </Button>
                  <Button
                    onPress={onPressExplore}
                    label={l`Explore the app`}
                    size="large"
                    color="primary"
                    variant="ghost"
                    style={[a.bg_transparent, {width: 220}]}
                    hoverStyle={[a.bg_transparent]}>
                    {({hovered}) => (
                      <ButtonText
                        style={[hovered && [a.underline], {color: GOLD_LIGHT}]}>
                        <Trans>Explore the app</Trans>
                      </ButtonText>
                    )}
                  </Button>
                </View>
                <View style={[a.align_center, {minWidth: 200}]}>
                  <Text
                    style={[
                      a.text_md,
                      a.text_center,
                      {color: SOFT_TEXT, lineHeight: 24},
                    ]}>
                    <Trans>Already have an account?</Trans>{' '}
                    <Pressable
                      onPress={onPressSignIn}
                      onPointerEnter={() => setSignInLinkHovered(true)}
                      onPointerLeave={() => setSignInLinkHovered(false)}
                      accessibilityRole="button"
                      accessibilityLabel={l`Sign in`}
                      accessibilityHint="">
                      <Text
                        style={[
                          a.font_semi_bold,
                          {
                            color: GOLD,
                            fontSize: undefined,
                          },
                          signInLinkHovered && a.underline,
                        ]}>
                        <Trans>Sign in</Trans>
                      </Text>
                    </Pressable>
                  </Text>
                </View>
              </View>
            </View>
            <Button
              label={l`Close welcome modal`}
              style={[
                a.absolute,
                {
                  top: 8,
                  right: 8,
                },
                a.bg_transparent,
              ]}
              hoverStyle={[a.bg_transparent]}
              onPress={() => {
                ax.metric('welcomeModal:dismissed', {})
                fadeOutAndClose()
              }}
              color="secondary"
              size="small"
              variant="ghost"
              shape="round">
              {({hovered, pressed, focused}) => (
                <XIcon
                  size="md"
                  style={{
                    color: CREAM,
                    opacity: hovered || pressed || focused ? 1 : 0.7,
                  }}
                />
              )}
            </Button>
          </ImageBackground>
        </View>
      </FocusScope.FocusScope>
    </View>
  )
}
