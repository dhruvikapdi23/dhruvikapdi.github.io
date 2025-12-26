'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "eb236b722eef4d5699a4a94ef7838a1a",
"version.json": "009c9e65172e010890f7f65fde438006",
"index.html": "80b7f3c2a7bb29c643595523dbc0fc2e",
"/": "80b7f3c2a7bb29c643595523dbc0fc2e",
"main.dart.js": "ff049661d2b29454de224afafa9da5b7",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"manifest.json": "d40c47d1c161f94dbcb13094d37f1f55",
"assets/NOTICES": "dd1a6462be19f064d40c11f816348a84",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/AssetManifest.bin.json": "f84f5c17aa160a91fa719277e26a5696",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/localization/test/assets/lang2/en_US.json": "b389499c34b7ee2ec98c62fe49e08fa0",
"assets/packages/localization/test/assets/lang2/pt_BR.json": "08e9b784a138126822761beec7614524",
"assets/packages/localization/test/assets/lang/en_US.json": "18804652fbce3b62aacb6cce6f572f3c",
"assets/packages/localization/test/assets/lang/pt_BR.json": "f999b93065fe17d355d1ac5dcc1ff830",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/AssetManifest.bin": "ee722bce0a8e1fde6adbd56cbdcae559",
"assets/fonts/MaterialIcons-Regular.otf": "84e8820d690a2c2cacd8fb1f3ca9d4b8",
"assets/assets/svg/supabase.svg": "525c7eec6ffb91bd0434e462e59689c3",
"assets/assets/svg/firebase.svg": "1da8d950e3f30a69d7c957c26238e1de",
"assets/assets/svg/github.svg": "0fc80f1ec7464970732f3b0655d74d79",
"assets/assets/svg/flutter.svg": "5c3a6308a335872a831a9f836f0e236c",
"assets/assets/svg/website.svg": "40dd50848b15caf1649a04163a3b5dd7",
"assets/assets/svg/xcode.svg": "9ab6776fd5b25b5541d8f12033201bfe",
"assets/assets/svg/projectBg.svg": "c9aa5863e65f3033bb4b370340ef09db",
"assets/assets/svg/email.svg": "31e496b4814c6ef76d13a98b5b90f307",
"assets/assets/svg/visual_studio.svg": "2c2b59fdbff9bf14176982fda623ad5c",
"assets/assets/svg/google_store.svg": "c6d30811dfaa439c799b4132a8e86bc7",
"assets/assets/svg/mongodb.svg": "409452f1b3c56ada4efdcfbd39ff1142",
"assets/assets/svg/dart.svg": "20d7b82998ddc6f73a4310bf58e609df",
"assets/assets/svg/sqlite.svg": "10910d897d1a918e15df4ec9be612fb9",
"assets/assets/svg/codecanyon.svg": "ca1b0f7bc06401c912c6389730c0e7ad",
"assets/assets/svg/admin.svg": "6c68b689ec0025f8273566e2397aeb2b",
"assets/assets/svg/linkedIn.svg": "edfa71fb77de9aefb6dc73fcdeecf3db",
"assets/assets/svg/hive.svg": "f7770eda904a094f5287adb29d49c7e3",
"assets/assets/svg/android_studio.svg": "874a41fd9733d2b0a674ba22fd8abad1",
"assets/assets/images/email.png": "f69b5d51bd9232296984e1a8c05abd00",
"assets/assets/images/introBg.png": "a6d234799a3ee0a9d162c7d9cf05264e",
"assets/assets/images/introBg.jpg": "9ef91b58f2dbd8e0dab5f160885d126c",
"assets/assets/images/fixit1.png": "e35544340cbc922ed3b641dc33de739e",
"assets/assets/images/projectBg.png": "3a016bf56eab5c2ee37e4cbc7a3eb2f8",
"assets/assets/images/fixit3.png": "14cc1bf784cd8a9a2e9c97e6517da579",
"assets/assets/images/fixit2.png": "57659ef56c31004b2b36615343fd2bcc",
"assets/assets/images/fixit4.png": "9fe274bd5e2cf8ede4f0b01e2cc1ccab",
"assets/assets/images/chatzy4.png": "7fba3b18b37e506626d2ad728a1908ee",
"assets/assets/images/chatzy5.png": "214d798fbe7377a6ad8e2ab876889d88",
"assets/assets/images/github.png": "a9dba215ebb679b3fc9606b08bef38d8",
"assets/assets/images/projectBg2.png": "065ec9dfc3b077e129f6a444de2adf56",
"assets/assets/images/user.png": "4b77b41ab0d821e30439c9958ca1edb9",
"assets/assets/images/chatzy2.png": "d19ae669bf83ffb4c01e22a605125085",
"assets/assets/images/user.jpg": "8134827f0326cc7c21d2a26c96ee18f0",
"assets/assets/images/chatzy3.png": "04442d7ebcf0576acd48ae39d38bbbce",
"assets/assets/images/contactBg.png": "c7122d28cb939238df4ad8ef9dcff037",
"assets/assets/images/chatzy1.png": "a29e04e5536ccdedb47b7af1a48f8f83",
"assets/assets/images/skillBg.png": "c7fa2ea923d4ddc6453a8e3762cf49c1",
"assets/assets/images/goapp4.png": "b53bedc1fc2ade3c6a5e00e8550763b2",
"assets/assets/images/experienceBg.png": "ee4dd8197043cb95d84c65aa588fb644",
"assets/assets/images/multikart1.png": "735104761e1956f60786e2899d0f329d",
"assets/assets/images/goapp5.png": "cf3577083867713e4489dab6b461c9a3",
"assets/assets/images/multikart2.png": "abb97af01bd6ad894863b517f66b975d",
"assets/assets/images/contactBg2.png": "8451494a2c036a615b14e5273e7d1f12",
"assets/assets/images/contactBg3.png": "f54dc2d7bd3436489b2d14883c07fd2a",
"assets/assets/images/multikart3.png": "18f87a6bf5bedc57ac4516d0017ecae7",
"assets/assets/images/goapp6.png": "e36d49711bbe91e8e41bc6f7d3daf667",
"assets/assets/images/goapp2.png": "da0a8b3246088b2e52fb320dac75fca4",
"assets/assets/images/skillBg2.png": "c748e6e33e137930599ce35f2c55a3e3",
"assets/assets/images/goapp3.png": "15b1f5947c0430406d34d62f4eb9c485",
"assets/assets/images/linkedin.png": "5ff117bd18d6c9c49040f6122c56f565",
"assets/assets/images/goapp1.png": "8a30d19fc53ef63ee960c8ac3e694f76",
"assets/assets/images/contactBg4.png": "3100356b175b73377cc656e11fe513cd",
"assets/assets/images/multikart4.png": "e6a555a377090486a68f93db29741dd8",
"assets/assets/images/multikart5.png": "01711941d8871d9706f160a751baf6ae",
"assets/assets/images/contact1.png": "41b3aa799886e6977933f47ad6ca3c93",
"assets/assets/images/probot1.png": "a60d613cff33ce47dbba54a6e0bb6687",
"assets/assets/images/pdf.png": "2b5b983dc77e9be9b90e5d78f4f23874",
"assets/assets/images/contact2.png": "6964d774f64b87031692b6726f0ac2e4",
"assets/assets/images/probot2.png": "5842667b9ddea6260bb73940f6ec56c3",
"assets/assets/images/bg.png": "ce8d58ce3d716467162a814a6f1dc44d",
"assets/assets/gif/Linkedin.gif": "c089155d0f397283859fb7f26a76f336",
"assets/assets/gif/email.gif": "029bdb29ae4801c395c85b68828a4c98",
"assets/assets/gif/check.gif": "640fa19e1b4c2675df6db5069d72949c",
"assets/assets/gif/github.gif": "1503e8227247f8ec4b44e5600b4e16f8",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
