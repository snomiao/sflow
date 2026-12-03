## [1.28.3](https://github.com/snomiao/sflow/compare/v1.28.2...v1.28.3) (2026-12-03)


### Bug Fixes

* point Node stream alias to built entry ([2ee276a](https://github.com/snomiao/sflow/commit/2ee276a8e2f62f20dc8d524b3394e870fe6820a4))

## [1.28.2](https://github.com/snomiao/sflow/compare/v1.28.1...v1.28.2) (2026-03-26)


### Bug Fixes

* align type declarations with implementations for merge, concat, join ([29c4879](https://github.com/snomiao/sflow/commit/29c487947142f11bfe0805222d473f81dd97b589))

## [1.28.1](https://github.com/snomiao/sflow/compare/v1.28.0...v1.28.1) (2026-03-19)


### Bug Fixes

* add NPM_TOKEN to release workflow for npm publishing ([8134799](https://github.com/snomiao/sflow/commit/8134799805cd8143b1328723828225b1c9b1a463))
* restore build:umd script removed by bun update ([55dc6a1](https://github.com/snomiao/sflow/commit/55dc6a1d048d66b6fe25dcf93570c9b819fcf192))
* update deps to latest and fix wseMerge → mergeAll rename in web-streams-extensions v1 ([25ea647](https://github.com/snomiao/sflow/commit/25ea6476cab63d52505d2657ba3ad296124759e4))

# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [1.28.0](https://github.com/snomiao/sflow/compare/v1.27.0...v1.28.0) (2026-03-19)


### Features

* add .unique() as alias for .uniq() method ([#18](https://github.com/snomiao/sflow/issues/18)) ([3f80859](https://github.com/snomiao/sflow/commit/3f808596b1c026858ddfd8703f2d22aef60d51d3))
* add retry(onError, fn) for wrapping functions with retry logic ([a58503d](https://github.com/snomiao/sflow/commit/a58503d7a9bce59c8387ac62a5611279d5218fe6))
* add sflow agent skill for Claude Code / Codex / Cursor ([dfd6a34](https://github.com/snomiao/sflow/commit/dfd6a34d234c586d910b6d7702ababcf85ba0409))
* configure semantic-release for automatic versioning and changelog ([b08d899](https://github.com/snomiao/sflow/commit/b08d899e50d9484f8117ac36aa611e1486d2e89c))
* modernize documentation design with custom CSS theme ([7c5a150](https://github.com/snomiao/sflow/commit/7c5a150088561c20b21cc5cc4716b34141630ca4))


### Bug Fixes

* chain stream errors to caller in mergeStream and unpromises ([#19](https://github.com/snomiao/sflow/issues/19)) ([f0ada49](https://github.com/snomiao/sflow/commit/f0ada4972635ee28f376db2149af02e2e2756fdb)), closes [#1](https://github.com/snomiao/sflow/issues/1)
* ci ([d2c67cd](https://github.com/snomiao/sflow/commit/d2c67cd9192f1d6bc250d803dc6716e4581509f5))
* correct tsdown dts config option (resolve -> true) ([d561918](https://github.com/snomiao/sflow/commit/d561918e8d1884891a92ff25d250830657be03c9))
* improve compat for consumers without skipLibCheck ([#22](https://github.com/snomiao/sflow/issues/22)) ([444a96f](https://github.com/snomiao/sflow/commit/444a96ffd9e6bcbe389bd05690d5f8fac57afd71))
* migrate build system to tsdown ([c2b9109](https://github.com/snomiao/sflow/commit/c2b9109762f89d518ad76e216d83c9acd73ace0c))
* remove react-hook-form peer dependency ([#23](https://github.com/snomiao/sflow/issues/23)) ([dc8f5c9](https://github.com/snomiao/sflow/commit/dc8f5c97df2c7bf49f3fc576dbc066a2966564cd))
* replace biome with oxlint and upgrade to TypeScript native preview ([ed04ddb](https://github.com/snomiao/sflow/commit/ed04ddb1580b57f79895e88cadc293f098de50c8))
* update GitHub Actions workflows with setup-node@v6 and npm registry ([a2d97cb](https://github.com/snomiao/sflow/commit/a2d97cbb0d6510e5504a51d64e7ff523d9ad3d99))
* update release workflow file in CI configuration ([7378f76](https://github.com/snomiao/sflow/commit/7378f76259fd407b192284e7a2334e9d9e10cb3d))
* use OIDC for npm authentication instead of NPM_TOKEN ([4aa95f3](https://github.com/snomiao/sflow/commit/4aa95f394d43f69a0643afd9df6246d5fd8d60f3))

### [1.18.2](https://github.com/snomiao/sflow/compare/v1.25.0...v1.18.2) (2025-09-17)

### [1.18.1](https://github.com/snomiao/sflow/compare/v1.18.0...v1.18.1) (2024-12-19)


### Bug Fixes

* **main:** type declare ([2bbd978](https://github.com/snomiao/sflow/commit/2bbd9783ee0ea12c3edc6dede00a95ec5d9e7932))

## [1.18.0](https://github.com/snomiao/sflow/compare/v1.17.1...v1.18.0) (2024-12-19)


### Features

* **unpromisesFn:** init ([c6b72e0](https://github.com/snomiao/sflow/commit/c6b72e0b70773337ae75e436360e106aa79c75a0))


### Bug Fixes

* **main:** upgrade polyfill ([9863678](https://github.com/snomiao/sflow/commit/9863678af5907e7cd2e7387c35c89af64848fbdb))

### [1.17.1](https://github.com/snomiao/sflow/compare/v1.17.0...v1.17.1) (2024-12-09)

## [1.17.0](https://github.com/snomiao/sflow/compare/v1.16.25...v1.17.0) (2024-12-09)


### Features

* **fork:** done ([f2bf6f1](https://github.com/snomiao/sflow/commit/f2bf6f1d7b11880e845d3d6d18341697d323a26a))


### Bug Fixes

* **main:** add froms test ([68d2420](https://github.com/snomiao/sflow/commit/68d2420eddc68e81a516b0b4f892a580b8c055b1))
* **main:** add test for concats ([b69d4c8](https://github.com/snomiao/sflow/commit/b69d4c8df03a53cbd98c7b2e75235c216fe43541))
* **main:** basedon ([766e0cc](https://github.com/snomiao/sflow/commit/766e0cc64352a2365990c1f300007c7e197a3cbf))
* **main:** remove depreacted test ([47c71ee](https://github.com/snomiao/sflow/commit/47c71ee12aa8ff1e36b7c6958d7336c5f31566d1))

### [1.16.25](https://github.com/snomiao/sflow/compare/v1.16.24...v1.16.25) (2024-11-21)


### Bug Fixes

* **main:** inf404 ([f33d3fb](https://github.com/snomiao/sflow/commit/f33d3fb9a3cc20b673a2ced33d5c6d36cda2cfee))

### [1.16.24](https://github.com/snomiao/sflow/compare/v1.16.23...v1.16.24) (2024-11-21)


### Bug Fixes

* **froms:** handle undefined ([7af9f7a](https://github.com/snomiao/sflow/commit/7af9f7a6e6302386b49b356a643c96c97d620462))
* **main:** deprecated fromNodeStream ([61a92ab](https://github.com/snomiao/sflow/commit/61a92abedbfbe5750d815b94148f2a94a7fa6400))
* **main:** deprecated fromNodeStream ([9b27058](https://github.com/snomiao/sflow/commit/9b270588e49210b6f84a77e85392544435c96275))

### [1.16.20](https://github.com/snomiao/sflow/compare/v1.16.19...v1.16.20) (2024-08-21)

### [1.16.19](https://github.com/snomiao/sflow/compare/v1.16.18...v1.16.19) (2024-08-19)

### [1.16.18](https://github.com/snomiao/sflow/compare/v1.16.17...v1.16.18) (2024-08-19)

### [1.16.17](https://github.com/snomiao/sflow/compare/v1.16.16...v1.16.17) (2024-08-12)

### [1.16.16](https://github.com/snomiao/sflow/compare/v1.16.15...v1.16.16) (2024-08-11)


### Bug Fixes

* **main:** format ([0993c23](https://github.com/snomiao/sflow/commit/0993c23eadc5ae0f4d5b423d51a5c84f2eac16e5))

### [1.16.15](https://github.com/snomiao/sflow/compare/v1.16.14...v1.16.15) (2024-08-11)

### [1.16.14](https://github.com/snomiao/sflow/compare/v1.16.13...v1.16.14) (2024-08-11)

### [1.16.13](https://github.com/snomiao/sflow/compare/v1.16.12...v1.16.13) (2024-08-11)

### [1.16.12](https://github.com/snomiao/sflow/compare/v1.16.11...v1.16.12) (2024-08-11)

### Bug Fixes

- **main:** stage ([0fc8219](https://github.com/snomiao/sflow/commit/0fc82196ec59ab10bb71d936eae0b2586aacfe18))
- **perf:** tsc ready ([6c0016e](https://github.com/snomiao/sflow/commit/6c0016e0b2a4a1677ba15ed051c62425834eef9f))

### [1.16.11](https://github.com/snomiao/sflow/compare/v1.16.10...v1.16.11) (2024-08-11)

### [1.16.10](https://github.com/snomiao/sflow/compare/v1.16.9...v1.16.10) (2024-08-10)

### [1.16.9](https://github.com/snomiao/sflow/compare/v1.16.8...v1.16.9) (2024-08-10)

### Bug Fixes

- **caches:** use list cache ([460adf6](https://github.com/snomiao/sflow/commit/460adf64f6c19ae342d56dc4a2b9237481b2355c))

### [1.16.8](https://github.com/snomiao/sflow/compare/v1.16.7...v1.16.8) (2024-08-10)

### [1.16.7](https://github.com/snomiao/sflow/compare/v1.16.6...v1.16.7) (2024-08-10)

### Bug Fixes

- **main:** add concats ([8adc4cb](https://github.com/snomiao/sflow/commit/8adc4cb218edfa63fd871b8b309f6aa99566d31c))
- **main:** ignore dist ([c0b2e7c](https://github.com/snomiao/sflow/commit/c0b2e7c7c8632f51dc85a3055211f776ccf7ac7b))
- **main:** lazy merge ([7f461c2](https://github.com/snomiao/sflow/commit/7f461c2ad4351180d176068200b9fe72636e8200))
- **main:** optimize error msg ([a9702e1](https://github.com/snomiao/sflow/commit/a9702e1dbb57be32b4419d9d25d3e24a878ce342))
- **main:** repeats and pipeto ([5179ba3](https://github.com/snomiao/sflow/commit/5179ba3561e89b085e97157561a02b232e04e344))

### [1.16.6](https://github.com/snomiao/sflow/compare/v1.16.5...v1.16.6) (2024-08-09)

### [1.16.5](https://github.com/snomiao/sflow/compare/v1.16.4...v1.16.5) (2024-08-09)

### Bug Fixes

- **main:** add run ([7e2ceab](https://github.com/snomiao/sflow/commit/7e2ceabbaea5fe963c4c668d5e0810f7656fbb64))
- **main:** better error note ([e20905b](https://github.com/snomiao/sflow/commit/e20905b47ef0bd68f0cde9be3461a817bf6f2cf3))

### [1.16.4](https://github.com/snomiao/sflow/compare/v1.16.3...v1.16.4) (2024-08-08)

### Bug Fixes

- **main:** allow dynamic concurrency ([77c3cd5](https://github.com/snomiao/sflow/commit/77c3cd5b285f18adf068015142d00a5e2a09132b))

### [1.16.3](https://github.com/snomiao/sflow/compare/v1.16.2...v1.16.3) (2024-08-08)

### Bug Fixes

- **main:** cacheskips ([e8e5e8c](https://github.com/snomiao/sflow/commit/e8e5e8c2648f76a550728a68a72cfd96dd67ebb6))

### [1.16.2](https://github.com/snomiao/sflow/compare/v1.16.1...v1.16.2) (2024-08-08)

### Bug Fixes

- **main:** add bylazies ([d4ce0dc](https://github.com/snomiao/sflow/commit/d4ce0dc541f49d99d1bdb277c1b7ad1aaae278a3))

### [1.16.1](https://github.com/snomiao/sflow/compare/v1.16.0...v1.16.1) (2024-08-08)

### Bug Fixes

- **main:** add tests for page-caches ([f57cb7d](https://github.com/snomiao/sflow/commit/f57cb7d9e5dfd8913ba761b606dc50411d7b3669))
- **main:** remove filter highWaterMark ([301e9fb](https://github.com/snomiao/sflow/commit/301e9fbf1c7bdd3874cdcd36f54b9764934a5a0f))

## [1.16.0](https://github.com/snomiao/sflow/compare/v1.15.40...v1.16.0) (2024-08-08)

### Features

- **lazyflow:** init ([5581fa5](https://github.com/snomiao/sflow/commit/5581fa579b7a49fbe6032b517a44a5135df1f627))

### [1.15.40](https://github.com/snomiao/sflow/compare/v1.15.39...v1.15.40) (2024-08-08)

### [1.15.39](https://github.com/snomiao/sflow/compare/v1.15.38...v1.15.39) (2024-08-07)

### Bug Fixes

- **main:** lazy page ([c16b20b](https://github.com/snomiao/sflow/commit/c16b20b241dc267a3bb2bcbd9dbad243aab79765))
- **main:** spec import index ([75b0048](https://github.com/snomiao/sflow/commit/75b00485608db594951af9b10894c5b7745730af))

### [1.15.38](https://github.com/snomiao/sflow/compare/v1.15.37...v1.15.38) (2024-08-07)

### Bug Fixes

- **main:** cachetype ([d7ca4b8](https://github.com/snomiao/sflow/commit/d7ca4b8efa2bd8398641aef743bc97ff13be4591))
- **main:** cachetype ([e27857a](https://github.com/snomiao/sflow/commit/e27857a3191cbb3ade174f6c30fbce6f2e4c2564))
- **main:** merges types ([87f605e](https://github.com/snomiao/sflow/commit/87f605e8cad5c66c7ba8db4d8d655f08e0f558bc))

### [1.15.37](https://github.com/snomiao/sflow/compare/v1.15.36...v1.15.37) (2024-08-07)

### Bug Fixes

- **main:** add example ([7d9b730](https://github.com/snomiao/sflow/commit/7d9b73081aedd23a87af8d57249bee03efa49d6e))
- **main:** fix tsconf ([2945f4d](https://github.com/snomiao/sflow/commit/2945f4d63ef4012fc5d6af505454064602efa267))
- **pagestream:** add polling test ([0f604c0](https://github.com/snomiao/sflow/commit/0f604c0c699aeb6e5ba578a756d9cdbba71d0174))

### [1.15.36](https://github.com/snomiao/sflow/compare/v1.15.35...v1.15.36) (2024-08-07)

### Bug Fixes

- **caches:** add tests with pagestream ([9699422](https://github.com/snomiao/sflow/commit/9699422762807636d7aaaacbcd85222d4584351c))
- **main:** allow cachekey ([c47dd89](https://github.com/snomiao/sflow/commit/c47dd892cb7b75804e364d1e8343226ed84d627f))
- **main:** allow not emit cached ([4c69eb6](https://github.com/snomiao/sflow/commit/4c69eb6ed2263db7d7b88321a37b48a3bd820c07))
- **main:** optional keys ([21db8e5](https://github.com/snomiao/sflow/commit/21db8e5715c6c783f0483d2108b092c9b69b7ae6))

### [1.15.35](https://github.com/snomiao/sflow/compare/v1.15.34...v1.15.35) (2024-08-07)

### Bug Fixes

- **main:** cache tails ([f5c179a](https://github.com/snomiao/sflow/commit/f5c179a25d29518668b229c6bdcd770ec3c9d3cb))
- **main:** caches done ([e330749](https://github.com/snomiao/sflow/commit/e330749218723a26117ab675b4c3f6515353b3c1))
- **main:** optimize tocount ([297f520](https://github.com/snomiao/sflow/commit/297f52025242d2c5f265b1175dbb4625ec87e958))

### [1.15.34](https://github.com/snomiao/sflow/compare/v1.15.33...v1.15.34) (2024-08-06)

### [1.15.33](https://github.com/snomiao/sflow/compare/v1.15.32...v1.15.33) (2024-08-06)

### Bug Fixes

- **main:** asyncmap ([da5e0e7](https://github.com/snomiao/sflow/commit/da5e0e7a3178624624ca08ce9d5ff8dda8b5eca4))

### [1.15.32](https://github.com/snomiao/sflow/compare/v1.15.31...v1.15.32) (2024-08-06)

### Bug Fixes

- **main:** allow flowsource in merge ([27e36e9](https://github.com/snomiao/sflow/commit/27e36e954ebe71f268c5ff43295c88a31a7e9727))

### [1.15.31](https://github.com/snomiao/sflow/compare/v1.15.30...v1.15.31) (2024-08-05)

### [1.15.30](https://github.com/snomiao/sflow/compare/v1.15.29...v1.15.30) (2024-08-05)

### Bug Fixes

- **main:** tsc ([f84a8ba](https://github.com/snomiao/sflow/commit/f84a8bab478f7f9900e5fd55030245771617d44d))

### [1.15.29](https://github.com/snomiao/sflow/compare/v1.15.28...v1.15.29) (2024-08-05)

### Bug Fixes

- **main:** add tsc script ([b89af00](https://github.com/snomiao/sflow/commit/b89af00edde96e58991763be443def4c19e611c9))
- **main:** misc ([a721356](https://github.com/snomiao/sflow/commit/a7213568f67bf4fc8aac17200b4108e987755b67))

### [1.15.28](https://github.com/snomiao/sflow/compare/v1.15.27...v1.15.28) (2024-08-03)

### [1.15.27](https://github.com/snomiao/sflow/compare/v1.15.26...v1.15.27) (2024-08-03)

### Bug Fixes

- **main:** add sflowType ([040f984](https://github.com/snomiao/sflow/commit/040f984f015ae8c5e65c859b78b234bf8f89e9af))
- **main:** mv svector ([8104815](https://github.com/snomiao/sflow/commit/81048156e38df280747015e9be6e961ca77f3a4d))
- **main:** xsvstream ([493bde3](https://github.com/snomiao/sflow/commit/493bde3fe05b6590ba78a75caac9aa4c8e001f04))

### [1.15.26](https://github.com/snomiao/sflow/compare/v1.15.23...v1.15.26) (2024-08-03)

### [1.15.25](https://github.com/snomiao/sflow/compare/v1.15.23...v1.15.25) (2024-08-03)

### [1.15.24](https://github.com/snomiao/sflow/compare/v1.15.23...v1.15.24) (2024-08-03)

### [1.15.23](https://github.com/snomiao/sflow/compare/v1.15.22...v1.15.23) (2024-08-01)

### [1.15.22](https://github.com/snomiao/sflow/compare/v1.15.21...v1.15.22) (2024-08-01)

### [1.15.21](https://github.com/snomiao/sflow/compare/v1.15.20...v1.15.21) (2024-07-31)

### Bug Fixes

- **main:** optimize test ([4d5d2b2](https://github.com/snomiao/sflow/commit/4d5d2b208779e18db7d874d30c47abc2d45e0fe8))

### [1.15.20](https://github.com/snomiao/sflow/compare/v1.15.19...v1.15.20) (2024-07-29)

### Bug Fixes

- **main:** concurrency as options ([43ee2bf](https://github.com/snomiao/sflow/commit/43ee2bf807a5b38a3f0a1c596f5458f740d3212e))
- **main:** concurrency as options ([53840d2](https://github.com/snomiao/sflow/commit/53840d2bfb90ab86763d26c8295ed1382dbc7e8b))
- **promise:** optional await ret ([4989b8c](https://github.com/snomiao/sflow/commit/4989b8c38ea4c93d500f137c9f6882bf3b0e8311))

### [1.15.19](https://github.com/snomiao/sflow/compare/v1.15.18...v1.15.19) (2024-07-27)

### [1.15.18](https://github.com/snomiao/sflow/compare/v1.15.17...v1.15.18) (2024-07-27)

### Bug Fixes

- **svector:** add ([3680bec](https://github.com/snomiao/sflow/commit/3680beceaaee84dcf53077a993c1c97c1a10a22c))

### [1.15.17](https://github.com/snomiao/sflow/compare/v1.15.16...v1.15.17) (2024-07-26)

### Bug Fixes

- **main:** enqueue order ([44211dc](https://github.com/snomiao/sflow/commit/44211dcec079f80d4af0e4d7773946f544483460))
- **reduce:** emitter ([f3b5143](https://github.com/snomiao/sflow/commit/f3b51436eb329920d8d92ab144e39de08d289bf9))

### [1.15.16](https://github.com/snomiao/sflow/compare/v1.15.15...v1.15.16) (2024-07-24)

### Bug Fixes

- **chunkif:** defaults to exclusive ([1bb85ac](https://github.com/snomiao/sflow/commit/1bb85acff0000228586e0a6cd4bead589f82d9bd))
- **main:** emitter ([aabd908](https://github.com/snomiao/sflow/commit/aabd9085270e29f8449be7e3d029f78f5ea69e72))
- **main:** strin ([398e606](https://github.com/snomiao/sflow/commit/398e6065480d26a39d84956e0918f48749bd9a3b))
- **reduceEmit:** typo ([4a74b62](https://github.com/snomiao/sflow/commit/4a74b6255f7e09e0701d3abe5387f0408ddd0169))

### [1.15.15](https://github.com/snomiao/sflow/compare/v1.15.14...v1.15.15) (2024-07-24)

### Bug Fixes

- **main:** add nodestream export ([99ec6e1](https://github.com/snomiao/sflow/commit/99ec6e14332cfb51b0f7ed4869925ce07baa6e98))

### [1.15.14](https://github.com/snomiao/sflow/compare/v1.15.13...v1.15.14) (2024-07-24)

### Bug Fixes

- **main:** reduces type ([68839f6](https://github.com/snomiao/sflow/commit/68839f62b3f0f3c52d2846758c72ed3bb8db7941))

### [1.15.13](https://github.com/snomiao/sflow/compare/v1.15.12...v1.15.13) (2024-07-24)

### Bug Fixes

- **throttle:** looser test ([383a342](https://github.com/snomiao/sflow/commit/383a342686869c2d08d297a02fe1426900593bb1))

### [1.15.12](https://github.com/snomiao/webstream-kernel/compare/v1.15.11...v1.15.12) (2024-07-24)

### [1.15.11](https://github.com/snomiao/sflow/compare/v1.15.10...v1.15.11) (2024-07-24)

### Bug Fixes

- **main:** add line breaks in merge error ([80f2ae4](https://github.com/snomiao/sflow/commit/80f2ae465ca5d808807b2fc5218ab91638ff0d15))
- **sflow:** update ([46e03bf](https://github.com/snomiao/sflow/commit/46e03bf5885caaff5a2b089e0d93c7bda00305e7))
- **uniq:** use filters as kernel ([982c22f](https://github.com/snomiao/sflow/commit/982c22f3754383a626111ee91c6c7563edc9b8db))

### [1.15.10](https://github.com/snomiao/webstream-kernel/compare/v1.15.9...v1.15.10) (2024-07-23)

### Bug Fixes

- **main:** add tests ([7f1f29e](https://github.com/snomiao/webstream-kernel/commit/7f1f29e936a52f2c297051977d5aad165a5a44e8))

### [1.15.9](https://github.com/snomiao/webstream-kernel/compare/v1.15.8...v1.15.9) (2024-07-23)

### Bug Fixes

- **main:** sflow ([1ad4b28](https://github.com/snomiao/webstream-kernel/commit/1ad4b28766f584d4803e4c89201a66a66ce25936))

### [1.15.8](https://github.com/snomiao/webstream-kernel/compare/v1.15.7...v1.15.8) (2024-07-23)

### Bug Fixes

- **confluences:** allow lazy read ([3663914](https://github.com/snomiao/webstream-kernel/commit/3663914dfeb0f6a1f0729266025946aee266c31e))

### [1.15.7](https://github.com/snomiao/webstream-kernel/compare/v1.15.6...v1.15.7) (2024-07-22)

### Bug Fixes

- **main:** add todo doc ([9a4ed5c](https://github.com/snomiao/webstream-kernel/commit/9a4ed5cf8e705928fe549e8ac683ddcc93fec0ea))
- **main:** removelogs ([f90f69b](https://github.com/snomiao/webstream-kernel/commit/f90f69bf3d30b606862594f346e02a2980ea3d92))

### [1.15.6](https://github.com/snomiao/webstream-kernel/compare/v1.15.5...v1.15.6) (2024-07-22)

### Bug Fixes

- **throttles:** better queue ([f72ec6a](https://github.com/snomiao/webstream-kernel/commit/f72ec6ae4d5235088e5eb0463270d77758d34272))
- **throttles:** ensure last emit ([81f610e](https://github.com/snomiao/webstream-kernel/commit/81f610ed1579cf1698c45be1ba7abfd7ffd55bb0))

### [1.15.5](https://github.com/snomiao/webstream-kernel/compare/v1.15.4...v1.15.5) (2024-07-22)

### Bug Fixes

- **pageflow:** type ([f27928c](https://github.com/snomiao/webstream-kernel/commit/f27928c84ee2d273074e13cfbab92a4782ded968))

### [1.15.4](https://github.com/snomiao/webstream-kernel/compare/v1.15.3...v1.15.4) (2024-07-22)

### Bug Fixes

- **main:** pagestream ([c2b864b](https://github.com/snomiao/webstream-kernel/commit/c2b864bfaeab16cbb8a85ff8f6a0e6f885d50b9a))
- **pagestream:** use cursor ([80b4cac](https://github.com/snomiao/webstream-kernel/commit/80b4cac25d470e57ad4f019a8707ec7ee6dc25c0))

### [1.15.3](https://github.com/snomiao/webstream-kernel/compare/v1.15.2...v1.15.3) (2024-07-22)

### [1.15.2](https://github.com/snomiao/webstream-kernel/compare/v1.15.1...v1.15.2) (2024-07-22)

### Bug Fixes

- **main:** rangeFlow ([48d011a](https://github.com/snomiao/webstream-kernel/commit/48d011aab0a5ca1e40978de9bd538a9fb3d1a050))

### [1.15.1](https://github.com/snomiao/webstream-kernel/compare/v1.15.0...v1.15.1) (2024-07-22)

### Bug Fixes

- **main:** strings tream ([90a80f7](https://github.com/snomiao/webstream-kernel/commit/90a80f7043ba2447130bda1f3a5adebaa8bf2227))
- **ranges:** export ([50d557d](https://github.com/snomiao/webstream-kernel/commit/50d557daf886ddbb35b9d8be2cd2228f9eb398cf))

## [1.15.0](https://github.com/snomiao/webstream-kernel/compare/v1.14.1...v1.15.0) (2024-07-22)

### Features

- **convolve:** init ([2ebcf0d](https://github.com/snomiao/webstream-kernel/commit/2ebcf0d4de4e1b8d5a30d371c42e5dc6b73683bd))
- **main:** toone ([b6ab364](https://github.com/snomiao/webstream-kernel/commit/b6ab3648a211906c6d295c5cdbb0ec2575ea0a76))

### Bug Fixes

- **main:** better error info ([1081994](https://github.com/snomiao/webstream-kernel/commit/1081994217d972816651e98072846b426496a5c1))
- **sflow:** type ([4ae8856](https://github.com/snomiao/webstream-kernel/commit/4ae8856fa6dc204f8ccc6046672db7308f8e973c))

### [1.14.1](https://github.com/snomiao/webstream-kernel/compare/v1.14.0...v1.14.1) (2024-07-19)

### Bug Fixes

- **toLatest:** deep nest ([799a2f5](https://github.com/snomiao/webstream-kernel/commit/799a2f5d43bc052c9b7fec3c26758750eb82b3eb))

## [1.14.0](https://github.com/snomiao/webstream-kernel/compare/v1.13.0...v1.14.0) (2024-07-19)

### Features

- **tolatest:** done ([0010007](https://github.com/snomiao/webstream-kernel/commit/0010007005815717f76decd25711e39901c6704d))

## [1.13.0](https://github.com/snomiao/webstream-kernel/compare/v1.12.2...v1.13.0) (2024-07-19)

### Features

- **main:** distributesby ([d43e547](https://github.com/snomiao/webstream-kernel/commit/d43e547a161b124c541192a86309b43f21752f56))

### Bug Fixes

- **main:** preventss ([373e54e](https://github.com/snomiao/webstream-kernel/commit/373e54e3dc5506139961a1b8e3d1242cfccddee0))

### [1.12.2](https://github.com/snomiao/webstream-kernel/compare/v1.12.1...v1.12.2) (2024-07-19)

### [1.12.1](https://github.com/snomiao/webstream-kernel/compare/v1.12.0...v1.12.1) (2024-07-19)

### Bug Fixes

- **confluence:** infert T ([e6ed748](https://github.com/snomiao/webstream-kernel/commit/e6ed748e3217e7deb7913bd4289dc18591198068))
- **main:** confluence ready ([abe082a](https://github.com/snomiao/webstream-kernel/commit/abe082ae3691f48856f562f1ba47085c98cef213))

## [1.12.0](https://github.com/snomiao/webstream-kernel/compare/v1.11.2...v1.12.0) (2024-07-18)

### Features

- **riffles:** done ([0c8cd2b](https://github.com/snomiao/webstream-kernel/commit/0c8cd2b5b0d95947ba4b71372e431ef06a6e3621))

### Bug Fixes

- **main:** confluence pipeline ([ae26747](https://github.com/snomiao/webstream-kernel/commit/ae26747b355b2c447cf1203668ec56a674ed36e9))
- **main:** parallels 2 ([f81d012](https://github.com/snomiao/webstream-kernel/commit/f81d012a4628e9cfad7ec8d7fa7cd9ad5511e83a))

### [1.11.2](https://github.com/snomiao/webstream-kernel/compare/v1.11.1...v1.11.2) (2024-07-18)

### Bug Fixes

- **lines:** sflow def ([4149be2](https://github.com/snomiao/webstream-kernel/commit/4149be25a3e5b67e0765c00278216283a02650bf))
- **main:** logs with console.log ([15bc700](https://github.com/snomiao/webstream-kernel/commit/15bc7002dddca67a02b999065c09498d63415bf1))

### [1.11.1](https://github.com/snomiao/webstream-kernel/compare/v1.11.0...v1.11.1) (2024-07-18)

## [1.11.0](https://github.com/snomiao/webstream-kernel/compare/v1.10.1...v1.11.0) (2024-07-18)

### Features

- **lines:** init ([df9190f](https://github.com/snomiao/webstream-kernel/commit/df9190f9f6eeefafa82e5114fed596f33a66d25d))

### Bug Fixes

- **main:** reduceEmits ([7c60c70](https://github.com/snomiao/webstream-kernel/commit/7c60c70db9fa1ad74f2e01444d2f00d3e218f1c0))

### [1.10.1](https://github.com/snomiao/webstream-kernel/compare/v1.10.0...v1.10.1) (2024-07-18)

## [1.10.0](https://github.com/snomiao/webstream-kernel/compare/v1.9.2...v1.10.0) (2024-07-18)

### Features

- **unpromises:** done ([97aadfe](https://github.com/snomiao/webstream-kernel/commit/97aadfe86869eacd6d72a938a131fbfd2297850c))

### Bug Fixes

- **main:** desc ([9ee20e3](https://github.com/snomiao/webstream-kernel/commit/9ee20e361a3df34586400e927a458382b1ff02e1))
- **main:** maybe ([e38131c](https://github.com/snomiao/webstream-kernel/commit/e38131c78e9663c70e701584f52f3c0b3da18d06))
- **unpromises:** add test ([d328405](https://github.com/snomiao/webstream-kernel/commit/d328405be1fd6a10611c563f1dc824a9bfed38aa))

### [1.9.2](https://github.com/snomiao/webstream-kernel/compare/v1.9.1...v1.9.2) (2024-07-12)

### Bug Fixes

- **main:** never ([2c4c0d4](https://github.com/snomiao/webstream-kernel/commit/2c4c0d42388b32c2a14d3595e50abf37ac4a1e66))

### [1.9.1](https://github.com/snomiao/webstream-kernel/compare/v1.9.0...v1.9.1) (2024-07-08)

## [1.9.0](https://github.com/snomiao/webstream-kernel/compare/v1.8.3...v1.9.0) (2024-07-07)

### Features

- **foreachs:** init ([b9943d9](https://github.com/snomiao/webstream-kernel/commit/b9943d90c1ac308c45517ac68c4426de5494ee7d))

### [1.8.3](https://github.com/snomiao/webstream-kernel/compare/v1.8.2...v1.8.3) (2024-07-07)

### [1.8.2](https://github.com/snomiao/webstream-kernel/compare/v1.8.1...v1.8.2) (2024-07-07)

### Bug Fixes

- **main:** logfn ([9b5a748](https://github.com/snomiao/webstream-kernel/commit/9b5a748ca2c7fceb6a580bf7c85a990859b48c00))

### [1.8.1](https://github.com/snomiao/webstream-kernel/compare/v1.8.0...v1.8.1) (2024-07-07)

## [1.8.0](https://github.com/snomiao/webstream-kernel/compare/v1.7.4...v1.8.0) (2024-07-07)

### Features

- **prevents:** init ([e318d3e](https://github.com/snomiao/webstream-kernel/commit/e318d3ee6dc14aa4f31cd55f62e7950beeb44e7c))

### [1.7.4](https://github.com/snomiao/webstream-kernel/compare/v1.7.3...v1.7.4) (2024-07-07)

### Bug Fixes

- **main:** nils ([8406eb2](https://github.com/snomiao/webstream-kernel/commit/8406eb24c0f0bc074b949a9c13ba64ca830c8b8c))

### [1.7.3](https://github.com/snomiao/webstream-kernel/compare/v1.7.2...v1.7.3) (2024-07-07)

### Bug Fixes

- **main:** add sf export ([f8ed4ee](https://github.com/snomiao/webstream-kernel/commit/f8ed4ee27233ce083cc4a7cc680c8804c39222ca))
- **main:** uniq val ([aa802e8](https://github.com/snomiao/webstream-kernel/commit/aa802e81a7abbdb01771ccd237fa5e5f1a41b55a))

### [1.7.2](https://github.com/snomiao/webstream-kernel/compare/v1.7.1...v1.7.2) (2024-07-06)

### [1.7.1](https://github.com/snomiao/webstream-kernel/compare/v1.7.0...v1.7.1) (2024-07-06)

## [1.7.0](https://github.com/snomiao/webstream-kernel/compare/v1.6.3...v1.7.0) (2024-07-06)

### Features

- **uniqs:** init ([bd4cc90](https://github.com/snomiao/webstream-kernel/commit/bd4cc901d12250c133aed80afdcdc0c892e2a4f9))

### Bug Fixes

- **main:** add tee test ([8e60875](https://github.com/snomiao/webstream-kernel/commit/8e608758dceed11748ee8a46cf765c4b26efb771))

### [1.6.3](https://github.com/snomiao/webstream-kernel/compare/v1.6.2...v1.6.3) (2024-07-04)

### [1.6.2](https://github.com/snomiao/snoflow/compare/v1.6.1...v1.6.2) (2024-07-04)

### Bug Fixes

- **main:** not await peek fn ([c1ff8a3](https://github.com/snomiao/snoflow/commit/c1ff8a3fffd2b5995fed8509d305d78380d47f27))
- **main:** re order peek fn ([a6711ef](https://github.com/snomiao/snoflow/commit/a6711efd4d7914c2669c32ac20fdd39b36dd8de5))

### [1.6.1](https://github.com/snomiao/snoflow/compare/v1.6.0...v1.6.1) (2024-06-30)

### Bug Fixes

- **web-streams-extensions:** is be dependenceis ([c0255bd](https://github.com/snomiao/snoflow/commit/c0255bd128cc5f173fa8abcbefa300e665244634))

## [1.6.0](https://github.com/snomiao/snoflow/compare/v1.5.0...v1.6.0) (2024-06-27)

### Features

- **chunkby:** init ([2c9a424](https://github.com/snomiao/snoflow/commit/2c9a424a190216dbed6767eb9a5b10c569551538))

### Bug Fixes

- **main:** add pmap test ([df4a32f](https://github.com/snomiao/snoflow/commit/df4a32f3d520d60c82dbb893107580e3d694926b))

## [1.5.0](https://github.com/snomiao/snoflow/compare/v1.4.8...v1.5.0) (2024-06-27)

### Features

- **main:** merge desc ([8cac190](https://github.com/snomiao/snoflow/commit/8cac19084c6135b3fd2080ffda746d0993034267))

### Bug Fixes

- **main:** merge asc ([590e2c8](https://github.com/snomiao/snoflow/commit/590e2c80195687d81318681c68f39813baa83108))

### [1.4.8](https://github.com/snomiao/snoflow/compare/v1.4.7...v1.4.8) (2024-06-27)

### [1.4.7](https://github.com/snomiao/snoflow/compare/v1.4.6...v1.4.7) (2024-06-27)

### [1.4.6](https://github.com/snomiao/snoflow/compare/v1.4.5...v1.4.6) (2024-06-27)

### [1.4.5](https://github.com/snomiao/snoflow/compare/v1.4.4...v1.4.5) (2024-06-27)

### Bug Fixes

- **main:** clean deps ([a39d092](https://github.com/snomiao/snoflow/commit/a39d09280e27d05e41c240865916474699ff64f8))

### [1.4.4](https://github.com/snomiao/snoflow/compare/v1.4.3...v1.4.4) (2024-06-27)

### Bug Fixes

- **main:** merge asc it works ([9858565](https://github.com/snomiao/snoflow/commit/9858565e86808f3082a7337559b7cbc79c2c38e8))

### [1.4.3](https://github.com/snomiao/snoflow/compare/v1.4.2...v1.4.3) (2024-06-27)

### Bug Fixes

- **main:** tocount ([3de653a](https://github.com/snomiao/snoflow/commit/3de653a7409cb15d787b39101eac3cf59119a19f))

### [1.4.2](https://github.com/snomiao/snoflow/compare/v1.4.1...v1.4.2) (2024-06-27)

### Bug Fixes

- **main:** wip bodyinit ([9de2af8](https://github.com/snomiao/snoflow/commit/9de2af815ae3c02050ed8421439543a56bb2db55))

### [1.4.1](https://github.com/snomiao/webstream-kernel/compare/v1.4.0...v1.4.1) (2024-06-27)

### Bug Fixes

- **main:** wip writable ([2abf981](https://github.com/snomiao/webstream-kernel/commit/2abf981a8c71077e597b170912b2d7cea78760bd))
- **unwind:** array path ([a380889](https://github.com/snomiao/webstream-kernel/commit/a38088977452adc9ecca6298095232eebd0474f1))

## [1.4.0](https://github.com/snomiao/webstream-kernel/compare/v1.3.14...v1.4.0) (2024-06-27)

### Features

- **ret:** as response ([4fa5d02](https://github.com/snomiao/webstream-kernel/commit/4fa5d02956b3550b7bf012ebff38e2d4d6dbf91e))

### Bug Fixes

- **main:** slice ([e2a5021](https://github.com/snomiao/webstream-kernel/commit/e2a5021c996cc55f3410184a1e5a4deaa37826d6))
- **main:** split files ([012f6ee](https://github.com/snomiao/webstream-kernel/commit/012f6ee372fab76044f0d09acc84374e40e04d64))
- **throughs:** use flowsource ([7882665](https://github.com/snomiao/webstream-kernel/commit/7882665e98611d31a567262f3dac2740c9ca0fcd))

### [1.3.14](https://github.com/snomiao/snoflow/compare/v1.3.13...v1.3.14) (2024-06-27)

### Bug Fixes

- **main:** deprecated ([18139e7](https://github.com/snomiao/snoflow/commit/18139e73d8c649cea1947239fb23e3316250bee2))

### [1.3.13](https://github.com/snomiao/snoflow/compare/v1.3.12...v1.3.13) (2024-06-27)

### [1.3.12](https://github.com/snomiao/snoflow/compare/v1.3.11...v1.3.12) (2024-06-27)

### [1.3.11](https://github.com/snomiao/snoflow/compare/v1.3.10...v1.3.11) (2024-06-27)

### [1.3.10](https://github.com/snomiao/snoflow/compare/v1.3.9...v1.3.10) (2024-06-26)

### [1.3.9](https://github.com/snomiao/snoflow/compare/v1.3.8...v1.3.9) (2024-06-26)

### Bug Fixes

- **main:** flowsource ([4e89d38](https://github.com/snomiao/snoflow/commit/4e89d387b6f512abfa881c8838a7fe8b8fe17569))

### [1.3.8](https://github.com/snomiao/snoflow/compare/v1.3.7...v1.3.8) (2024-06-26)

### [1.3.7](https://github.com/snomiao/snoflow/compare/v1.3.6...v1.3.7) (2024-06-26)

### [1.3.6](https://github.com/snomiao/snoflow/compare/v1.3.5...v1.3.6) (2024-06-26)

### [1.3.5](https://github.com/snomiao/snoflow/compare/v1.3.4...v1.3.5) (2024-06-26)

### [1.3.4](https://github.com/snomiao/snoflow/compare/v1.3.3...v1.3.4) (2024-06-26)

### [1.3.3](https://github.com/snomiao/snoflow/compare/v1.3.2...v1.3.3) (2024-06-26)

### [1.3.2](https://github.com/snomiao/snoflow/compare/v1.3.1...v1.3.2) (2024-06-26)

### [1.3.1](https://github.com/snomiao/snoflow/compare/v1.3.0...v1.3.1) (2024-06-26)

## [1.3.0](https://github.com/snomiao/snoflow/compare/v1.2.5...v1.3.0) (2024-06-26)

### Features

- **snoflow:** parallel utils ([1dceebb](https://github.com/snomiao/snoflow/commit/1dceebb3ee70403a5e03ee95d5a2a1628027569a))

### [1.2.5](https://github.com/snomiao/webstream-kernel/compare/v1.2.4...v1.2.5) (2024-06-22)

### [1.2.4](https://github.com/snomiao/webstream-kernel/compare/v1.2.3...v1.2.4) (2024-06-21)

### Bug Fixes

- **main:** basic tests ([ec8629b](https://github.com/snomiao/webstream-kernel/commit/ec8629ba2feeecbefdb755b88bbaafc490864d0e))

### [1.2.3](https://github.com/snomiao/webstream-kernel/compare/v1.2.2...v1.2.3) (2024-06-21)

### [1.2.2](https://github.com/snomiao/webstream-kernel/compare/v1.2.1...v1.2.2) (2024-06-21)

### [1.2.1](https://github.com/snomiao/webstream-kernel/compare/v1.2.0...v1.2.1) (2024-06-21)

## [1.2.0](https://github.com/snomiao/webstream-kernel/compare/v1.1.4...v1.2.0) (2024-06-21)

### Features

- **snoflow:** init ([4a94d6a](https://github.com/snomiao/webstream-kernel/commit/4a94d6a9cf64e454164d9eee28b1b9fbbe88ebf5))

### [1.1.2](https://github.com/snomiao/webstream-kernel/compare/v1.1.4...v1.1.2) (2024-06-21)

### [1.1.1](https://github.com/snomiao/webstream-kernel/compare/v1.1.4...v1.1.1) (2024-06-21)

### [1.1.4](https://github.com/snomiao/webstream-kernel/compare/v1.1.3...v1.1.4) (2024-06-21)

### [1.1.3](https://github.com/snomiao/webstream-kernel/compare/v1.1.2...v1.1.3) (2024-06-21)

### [1.1.2](https://github.com/snomiao/webstream-kernel/compare/v1.1.1...v1.1.2) (2024-06-21)

### [1.1.1](https://github.com/snomiao/webstream-kernel/compare/v1.1.0...v1.1.1) (2024-06-21)

## [1.1.0](https://github.com/snomiao/webstream-kernel/compare/v1.0.4...v1.1.0) (2024-06-21)

### Features

- **flow:** stream tees and joins ([7024afc](https://github.com/snomiao/webstream-kernel/commit/7024afca13e9b9be786c2d8286d93c9d58860cbe))

### [1.0.4](https://github.com/snomiao/webstream-kernel/compare/v1.0.3...v1.0.4) (2024-06-21)

### [1.0.3](https://github.com/snomiao/webstream-kernel/compare/v1.0.2...v1.0.3) (2024-06-21)

### [1.0.2](https://github.com/snomiao/webstream-kernel/compare/v1.0.1...v1.0.2) (2024-06-21)

### [1.0.1](https://github.com/snomiao/webstream-kernel/compare/v0.0.11...v1.0.1) (2024-06-21)

### [0.0.11](https://github.com/snomiao/webstream-kernel/compare/v0.0.10...v0.0.11) (2024-06-21)

### [0.0.10](https://github.com/snomiao/webstream-kernel/compare/v0.0.9...v0.0.10) (2024-06-21)

### [0.0.9](https://github.com/snomiao/webstream-kernel/compare/v0.0.8...v0.0.9) (2024-06-21)

### [0.0.8](https://github.com/snomiao/webstream-kernel/compare/v0.0.7...v0.0.8) (2024-06-21)

### Features

- **debounces:** done ([115d007](https://github.com/snomiao/webstream-kernel/commit/115d007a47383c1389b509245528d9334cf75f8f))

### [0.0.7](https://github.com/snomiao/webstream-kernel/compare/v0.0.6...v0.0.7) (2024-06-21)

### Bug Fixes

- **filters:** fix shouldEnqueue ([b408e82](https://github.com/snomiao/webstream-kernel/commit/b408e82c4c23055cc7e5673c022a4166b5c3f3cf))

### [0.0.6](https://github.com/snomiao/webstream-kernel/compare/v0.0.5...v0.0.6) (2024-06-21)

### [0.0.5](https://github.com/snomiao/webstream-kernel/compare/v0.0.4...v0.0.5) (2024-06-21)

### Features

- **lasts:** support limit ([12c85d2](https://github.com/snomiao/webstream-kernel/commit/12c85d2966759cd5a3b68a02986bbb0e04282353))

### [0.0.4](https://github.com/snomiao/webstream-kernel/compare/v0.0.3...v0.0.4) (2024-06-21)

### Bug Fixes

- **merges:** fix type ([f30d101](https://github.com/snomiao/webstream-kernel/commit/f30d10139d03c3fe4c9993d1d8d6ea73f3bda35b))

### [0.0.3](https://github.com/snomiao/webstream-kernel/compare/v0.0.2...v0.0.3) (2024-06-21)

### Features

- **filter:** nonnullable ([5776d7a](https://github.com/snomiao/webstream-kernel/commit/5776d7a6cd23fb9a1b8af819ea4589e97030066a))

### [0.0.2](https://github.com/snomiao/webstream-kernel/compare/v0.0.1...v0.0.2) (2024-06-21)

### Bug Fixes

- **webstream-kernel:** pkg name ([581166e](https://github.com/snomiao/webstream-kernel/commit/581166eae797942b39cb1bd57458ba3d4a7f5676))

### 0.0.1 (2024-06-21)

### Features

- **main:** init ([f3ecf27](https://github.com/snomiao/webstream-kernel/commit/f3ecf27b1cea74ae85074e36ccc675e94ad57c93))
