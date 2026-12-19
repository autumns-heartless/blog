import { createAuth0Client } from '@auth0/auth0-spa-js'
import { authConfig } from './auth_config'

let auth0Client
let auth0ClientPromise

export const initAuth0 = async () => {
  if (!auth0Client) {
    if (!auth0ClientPromise)
      auth0ClientPromise = createAuth0Client({
        domain: authConfig.domain,
        clientId: authConfig.clientId,
        authorizationParams: {
          redirect_uri: window.location.origin + '/callback',
        },
        cacheLocation: 'localstorage',
        useRefreshTokens: true, // 启用刷新令牌
        cacheExpiration: 3600, // 自定义缓存有效期（以秒为单位）
      })
        .then((client) => {
          auth0Client = client
          return client
        })
        .catch((error) => {
          auth0ClientPromise = undefined
          throw error
        })
    return auth0ClientPromise
  }
  return auth0Client
}

export const loginOwner = async () => {
  const auth0 = await initAuth0()
  // 保存用户登录前的页面URL
  try {
    localStorage.setItem('preLoginRedirect', window.location.href)
  } catch {
    /* Optional return address. */
  }
  await auth0.loginWithRedirect()
}

export const logoutOwner = async () => {
  const auth0 = await initAuth0()
  return auth0.logout({
    logoutParams: { returnTo: window.location.origin },
  })
}

export const login = async () => (await import('../../composables/useSiteSession')).openSiteLogin()
export const logout = async () => (await import('../../composables/useSiteSession')).signOut()

export const isAuthenticated = async () => {
  const auth0 = await initAuth0()
  return await auth0.isAuthenticated()
}

export const getUser = async () => {
  const auth0 = await initAuth0()
  return await auth0.getUser()
}
