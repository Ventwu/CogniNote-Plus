// CogniNote Pro Service Worker
// 版本控制
const CACHE_VERSION = 'cognote-v1.0.0';
const CACHE_NAME = `cognote-cache-${CACHE_VERSION}`;

// 需要缓存的资源
const STATIC_CACHE_URLS = [
    '/',
    '/index.html',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css',
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
    'https://cdn.jsdelivr.net/npm/chart.js'
];

// 动态缓存的资源模式
const DYNAMIC_CACHE_PATTERNS = [
    /\.(?:png|jpg|jpeg|svg|gif|webp)$/,
    /\.(?:js|css)$/,
    /api\//
];

// 缓存策略
const CACHE_STRATEGIES = {
    CACHE_FIRST: 'cache-first',
    NETWORK_FIRST: 'network-first',
    STALE_WHILE_REVALIDATE: 'stale-while-revalidate',
    NETWORK_ONLY: 'network-only',
    CACHE_ONLY: 'cache-only'
};

// 安装事件 - 缓存静态资源
self.addEventListener('install', event => {
    console.log('Service Worker 安装中...');
    
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('缓存静态资源...');
                return cache.addAll(STATIC_CACHE_URLS);
            })
            .then(() => {
                console.log('静态资源缓存完成');
                return self.skipWaiting();
            })
            .catch(error => {
                console.error('静态资源缓存失败:', error);
            })
    );
});

// 激活事件 - 清理旧缓存
self.addEventListener('activate', event => {
    console.log('Service Worker 激活中...');
    
    event.waitUntil(
        caches.keys()
            .then(cacheNames => {
                return Promise.all(
                    cacheNames.map(cacheName => {
                        if (cacheName !== CACHE_NAME) {
                            console.log('删除旧缓存:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(() => {
                console.log('缓存清理完成');
                return self.clients.claim();
            })
    );
});

// 获取事件 - 处理网络请求
self.addEventListener('fetch', event => {
    const { request } = event;
    const url = new URL(request.url);
    
    // 跳过非 GET 请求
    if (request.method !== 'GET') {
        return;
    }
    
    // 根据资源类型选择缓存策略
    const strategy = getCacheStrategy(request);
    
    event.respondWith(
        handleRequest(request, strategy)
    );
});

// 获取缓存策略
function getCacheStrategy(request) {
    const url = new URL(request.url);
    
    // HTML 文件使用网络优先策略
    if (request.destination === 'document') {
        return CACHE_STRATEGIES.NETWORK_FIRST;
    }
    
    // CSS 和 JS 文件使用缓存优先策略
    if (request.destination === 'style' || request.destination === 'script') {
        return CACHE_STRATEGIES.CACHE_FIRST;
    }
    
    // 图片使用缓存优先策略
    if (request.destination === 'image') {
        return CACHE_STRATEGIES.CACHE_FIRST;
    }
    
    // API 请求使用网络优先策略
    if (url.pathname.startsWith('/api/')) {
        return CACHE_STRATEGIES.NETWORK_FIRST;
    }
    
    // 外部资源使用 stale-while-revalidate 策略
    if (url.origin !== self.location.origin) {
        return CACHE_STRATEGIES.STALE_WHILE_REVALIDATE;
    }
    
    // 默认使用网络优先策略
    return CACHE_STRATEGIES.NETWORK_FIRST;
}

// 处理请求
async function handleRequest(request, strategy) {
    switch (strategy) {
        case CACHE_STRATEGIES.CACHE_FIRST:
            return cacheFirst(request);
        case CACHE_STRATEGIES.NETWORK_FIRST:
            return networkFirst(request);
        case CACHE_STRATEGIES.STALE_WHILE_REVALIDATE:
            return staleWhileRevalidate(request);
        case CACHE_STRATEGIES.NETWORK_ONLY:
            return fetch(request);
        case CACHE_STRATEGIES.CACHE_ONLY:
            return caches.match(request);
        default:
            return networkFirst(request);
    }
}

// 缓存优先策略
async function cacheFirst(request) {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
        return cachedResponse;
    }
    
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            cache.put(request, networkResponse.clone());
        }
        return networkResponse;
    } catch (error) {
        console.error('网络请求失败:', error);
        return new Response('离线状态，资源不可用', { status: 503 });
    }
}

// 网络优先策略
async function networkFirst(request) {
    const cache = await caches.open(CACHE_NAME);
    
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            cache.put(request, networkResponse.clone());
        }
        return networkResponse;
    } catch (error) {
        console.error('网络请求失败，尝试缓存:', error);
        const cachedResponse = await cache.match(request);
        
        if (cachedResponse) {
            return cachedResponse;
        }
        
        // 如果是 HTML 请求，返回离线页面
        if (request.destination === 'document') {
            return cache.match('/index.html');
        }
        
        return new Response('离线状态，资源不可用', { status: 503 });
    }
}

// Stale While Revalidate 策略
async function staleWhileRevalidate(request) {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(request);
    
    // 后台更新缓存
    const fetchPromise = fetch(request).then(networkResponse => {
        if (networkResponse.ok) {
            cache.put(request, networkResponse.clone());
        }
        return networkResponse;
    }).catch(error => {
        console.error('后台更新失败:', error);
    });
    
    // 立即返回缓存的响应，如果有的话
    return cachedResponse || fetchPromise;
}

// 消息处理
self.addEventListener('message', event => {
    const { type, payload } = event.data;
    
    switch (type) {
        case 'SKIP_WAITING':
            self.skipWaiting();
            break;
        case 'GET_VERSION':
            event.ports[0].postMessage({ version: CACHE_VERSION });
            break;
        case 'CLEAR_CACHE':
            clearCache().then(() => {
                event.ports[0].postMessage({ success: true });
            });
            break;
        default:
            console.log('未知消息类型:', type);
    }
});

// 清理缓存
async function clearCache() {
    const cacheNames = await caches.keys();
    await Promise.all(
        cacheNames.map(cacheName => caches.delete(cacheName))
    );
    console.log('所有缓存已清理');
}

// 后台同步
self.addEventListener('sync', event => {
    if (event.tag === 'background-sync') {
        event.waitUntil(doBackgroundSync());
    }
});

// 执行后台同步
async function doBackgroundSync() {
    try {
        // 这里可以添加后台同步逻辑
        // 例如：同步离线时创建的数据
        console.log('执行后台同步...');
    } catch (error) {
        console.error('后台同步失败:', error);
    }
}

// 推送通知
self.addEventListener('push', event => {
    if (event.data) {
        const data = event.data.json();
        const options = {
            body: data.body,
            icon: '/icon-192x192.png',
            badge: '/badge-72x72.png',
            vibrate: [100, 50, 100],
            data: data.data,
            actions: data.actions
        };
        
        event.waitUntil(
            self.registration.showNotification(data.title, options)
        );
    }
});

// 通知点击处理
self.addEventListener('notificationclick', event => {
    event.notification.close();
    
    if (event.action === 'open') {
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// 性能监控
self.addEventListener('fetch', event => {
    const startTime = performance.now();
    
    event.respondWith(
        handleRequest(event.request, getCacheStrategy(event.request))
            .then(response => {
                const endTime = performance.now();
                const duration = endTime - startTime;
                
                // 记录性能数据
                if (duration > 1000) {
                    console.warn(`慢请求检测: ${event.request.url} - ${duration}ms`);
                }
                
                return response;
            })
    );
});

console.log('Service Worker 已加载');