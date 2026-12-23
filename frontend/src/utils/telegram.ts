export const getTelegramUserData = () => {
    const telegram = window.Telegram?.WebApp

    return {
        userId: telegram?.initDataUnsafe?.user?.id,
        initData: telegram?.initData
    }
}

/**
 * Shows the native Telegram back button and wires up its click handler.
 * Returns a cleanup function (unregister handler + hide) for useEffect.
 */
export const showBackButton = (onClick: () => void) => {
    const backButton = window.Telegram?.WebApp?.BackButton

    if (!backButton) return

    backButton.onClick(onClick)
    backButton.show()

    return () => {
        backButton.offClick(onClick)
        backButton.hide()
    }
}

/**
 * Asks to confirm an action with the native Telegram popup.
 */
export const confirmAction = (message: string) =>
    new Promise<boolean>((resolve) => {
        window.Telegram?.WebApp?.showConfirm(message, resolve)
    })

/**
 * Makes Telegram ask before closing the Mini App.
 * Returns a cleanup function (turns it off) for useEffect.
 */
export const enableClosingConfirmation = () => {
    const webApp = window.Telegram?.WebApp

    if (!webApp) return

    webApp.enableClosingConfirmation()

    return () => webApp.disableClosingConfirmation()
}