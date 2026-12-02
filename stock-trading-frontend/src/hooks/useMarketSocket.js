import { useEffect, useRef, useState } from 'react'
import { Client } from '@stomp/stompjs'
import SockJS from 'sockjs-client'
import { WS_BASE } from '../services/api'

// Backend broadcasts StockPrice objects to /topic/prices/{SYMBOL} over STOMP/SockJS.
export function useMarketSocket(symbols, onPrice) {
  const callback = useRef(onPrice); callback.current = onPrice
  const [connected, setConnected] = useState(false)
  const key = [...new Set(symbols || [])].sort().join(',')
  useEffect(() => {
    if (!key) return
    const client = new Client({
      webSocketFactory: () => new SockJS(WS_BASE),
      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
      onConnect: () => {
        setConnected(true)
        key.split(',').forEach(symbol => client.subscribe(`/topic/prices/${symbol}`, message => {
          try { callback.current?.(JSON.parse(message.body)) } catch (e) { console.error('Invalid market tick', e) }
        }))
      },
      onDisconnect: () => setConnected(false),
      onWebSocketClose: () => setConnected(false),
      onStompError: frame => console.warn('Market socket error', frame.headers?.message)
    })
    client.activate()
    return () => { setConnected(false); client.deactivate() }
  }, [key])
  return connected
}
