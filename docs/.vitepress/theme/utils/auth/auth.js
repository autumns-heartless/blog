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

export const login = async () => {
  const auth0 = await initAuth0()
  // 保存用户登录前的页面URL
  localStorage.setItem('preLoginRedirect', window.location.href)
  await auth0.loginWithRedirect()
}

export const logout = async () => {
  const auth0 = await initAuth0()
  auth0.logout({
    returnTo: window.location.origin,
  })
}

export const isAuthenticated = async () => {
  const auth0 = await initAuth0()
  return await auth0.isAuthenticated()
}

export const getUser = async () => {
  const auth0 = await initAuth0()
  return await auth0.getUser()
}
