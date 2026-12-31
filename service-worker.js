const VERSION = "26e071997946c958";
const CACHE = "semio-site-" + VERSION;
const MARK = "<meta name=\"semio-site\" content=\"26e071997946c958\">";
const DIGESTS = new Map([["/404.html","e7a30cba385f1008c2b35993b94071a7096dabe3e56c6af4572071df7d749cf3"],["/favicon.ico","a54bfa1076d71cc4f34810cc64506b52deb537ad3a07589ca1a1a4c07ed96399"],["/favicon.svg","912c1dd47473c023facf1635ff1ad21edb4a5811dd5cf91f640327282c1825f9"],["/index.html","e7a30cba385f1008c2b35993b94071a7096dabe3e56c6af4572071df7d749cf3"],["/mesh/🌱️metabolism/🌉️bridge/💥️bridge_collider.glb","672a8b859a34cc2fff69c172076db77f0e68ada2cef53312fe85734cee06ba47"],["/mesh/🌱️metabolism/🌉️bridge/🧊️bridge.glb","92f82534b483e6cbe45a6adfd2ea2c6f534f09d90e55f785101c0ee9f837dd26"],["/mesh/🌱️metabolism/🏛️capitals/▫️square/💥️capital_collider.glb","6ac57c7cb88a7642b5b63c45ef53f730bf8fec4d2099d756685f27524b6a6a95"],["/mesh/🌱️metabolism/🏛️capitals/▫️square/🧊️capital.glb","2e2a51c48083983526c657e1c103c29549644e8381636cf79fd0682b28a7f06c"],["/mesh/🌱️metabolism/🏛️capitals/🔘️cylindric/💥️cylindric-capital_collider.glb","60d3c3de813490db2c60f2c2aab343ef392f0070dd42cd8e1a224780f416553b"],["/mesh/🌱️metabolism/🏛️capitals/🔘️cylindric/🧊️cylindric-capital.glb","887ad33d133b47e0d6ab783a67df54bbf9cb89925092edecbdd9de423ef09a0f"],["/mesh/🌱️metabolism/🏞️balconies/↗️slash/💥️capsule-with-balcony_slash_collider.glb","beeee6947a16cf215c2acb9128a529de7c69e1637ff48ec00afd52d707048b0c"],["/mesh/🌱️metabolism/🏞️balconies/↗️slash/🧊️capsule-with-balcony_slash.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🏞️balconies/↘️backslash/💥️capsule-with-balcony_backslash_collider.glb","beeee6947a16cf215c2acb9128a529de7c69e1637ff48ec00afd52d707048b0c"],["/mesh/🌱️metabolism/🏞️balconies/↘️backslash/🧊️capsule-with-balcony_backslash.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🏞️balconies/⚡️z/💥️capsule-with-balcony_z_collider.glb","7b79d4d75a0be191ee5856cfdec4c85719fc6249b47a268fa8d98ad8f3f66b4e"],["/mesh/🌱️metabolism/🏞️balconies/⚡️z/🧊️capsule-with-balcony_z.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🏞️balconies/🅿️p/💥️capsule-with-balcony_p_collider.glb","bbcff1c4199d651e0b5d4cf3f5339f8267a33de0481a8596d79504077aad2903"],["/mesh/🌱️metabolism/🏞️balconies/🅿️p/🧊️capsule-with-balcony_p.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🏞️balconies/🐍️s/💥️capsule-with-balcony_s_collider.glb","bbcff1c4199d651e0b5d4cf3f5339f8267a33de0481a8596d79504077aad2903"],["/mesh/🌱️metabolism/🏞️balconies/🐍️s/🧊️capsule-with-balcony_s.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🏞️balconies/📐️l/💥️capsule-with-balcony_L_collider.glb","beeee6947a16cf215c2acb9128a529de7c69e1637ff48ec00afd52d707048b0c"],["/mesh/🌱️metabolism/🏞️balconies/📐️l/🧊️capsule-with-balcony_L.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🏞️balconies/🔎️q/💥️capsule-with-balcony_q_collider.glb","7b79d4d75a0be191ee5856cfdec4c85719fc6249b47a268fa8d98ad8f3f66b4e"],["/mesh/🌱️metabolism/🏞️balconies/🔎️q/🧊️capsule-with-balcony_q.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🏞️balconies/🪝️j/💥️capsule-with-balcony_J_collider.glb","beeee6947a16cf215c2acb9128a529de7c69e1637ff48ec00afd52d707048b0c"],["/mesh/🌱️metabolism/🏞️balconies/🪝️j/🧊️capsule-with-balcony_J.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/💊️capsules/↗️slash/💥️capsule_slash_collider.glb","420ced9bf7fa02a04433d80490aab5c552f97e6d6bb0e3b82ee9a9c785ffa956"],["/mesh/🌱️metabolism/💊️capsules/↗️slash/🧊️capsule_slash.glb","f2b1fbf990658cf0aba0561322f1fab2b63573f4851f3c6c20dd157b0c90cb7e"],["/mesh/🌱️metabolism/💊️capsules/↘️backslash/💥️capsule_backslash_collider.glb","420ced9bf7fa02a04433d80490aab5c552f97e6d6bb0e3b82ee9a9c785ffa956"],["/mesh/🌱️metabolism/💊️capsules/↘️backslash/🧊️capsule_backslash.glb","2aaddbffd823625f7f86487971cbf3d290f1e50f6f8c19522bdf19fc5f96b1cc"],["/mesh/🌱️metabolism/💊️capsules/⚡️z/💥️capsule_z_collider.glb","420ced9bf7fa02a04433d80490aab5c552f97e6d6bb0e3b82ee9a9c785ffa956"],["/mesh/🌱️metabolism/💊️capsules/⚡️z/🧊️capsule_z.glb","136df10be714e4351f2d2b767c56de7f5fda6dbdb5f283bb64d7baedc1123f40"],["/mesh/🌱️metabolism/💊️capsules/🅿️p/💥️capsule_p_collider.glb","420ced9bf7fa02a04433d80490aab5c552f97e6d6bb0e3b82ee9a9c785ffa956"],["/mesh/🌱️metabolism/💊️capsules/🅿️p/🧊️capsule_p.glb","ec924d09740ccc3b9c83be8a01076b40dc971dae416f407d78e2a10ac61e98a0"],["/mesh/🌱️metabolism/💊️capsules/🐍️s/💥️capsule_s_collider.glb","420ced9bf7fa02a04433d80490aab5c552f97e6d6bb0e3b82ee9a9c785ffa956"],["/mesh/🌱️metabolism/💊️capsules/🐍️s/🧊️capsule_s.glb","16b5fe5f4bfc9b08e0b13fc2da68a31069d73dd9ce7fc037de9426a533a9919c"],["/mesh/🌱️metabolism/💊️capsules/📐️l/💥️capsule_L_collider.glb","420ced9bf7fa02a04433d80490aab5c552f97e6d6bb0e3b82ee9a9c785ffa956"],["/mesh/🌱️metabolism/💊️capsules/📐️l/🧊️capsule_L.glb","5a2fc5b8e4a1cbdac8e22fbe96be4dadc09fbd7790536a58c084182af8e78cc1"],["/mesh/🌱️metabolism/💊️capsules/🔎️q/💥️capsule_q_collider.glb","420ced9bf7fa02a04433d80490aab5c552f97e6d6bb0e3b82ee9a9c785ffa956"],["/mesh/🌱️metabolism/💊️capsules/🔎️q/🧊️capsule_q.glb","0c3658a1c43a18883e4ac649725d2fc883851cd26da519742e9cd06ae601ee95"],["/mesh/🌱️metabolism/💊️capsules/🪝️j/💥️capsule_J_collider.glb","420ced9bf7fa02a04433d80490aab5c552f97e6d6bb0e3b82ee9a9c785ffa956"],["/mesh/🌱️metabolism/💊️capsules/🪝️j/🧊️capsule_J.glb","aa2ac5ae3306b48f3001668e250b0f774a3bf29c56c28440130c2b2de5518592"],["/mesh/🌱️metabolism/📐️trapezoids/↗️slash/💥️trapezoid-capsule_slash_collider.glb","47e7030e63d172202ac0b85194ec62fb8b1f7af2dd048e5ef49bb18331632b54"],["/mesh/🌱️metabolism/📐️trapezoids/↗️slash/🧊️trapezoid-capsule_slash.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/📐️trapezoids/↘️backslash/💥️trapezoid-capsule_backslash_collider.glb","02854fc19ada834585ec668ba0cc1e44c84796558a0396d8d994bba83631c80c"],["/mesh/🌱️metabolism/📐️trapezoids/↘️backslash/🧊️trapezoid-capsule_backslash.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/📐️trapezoids/⚡️z/💥️trapezoid-capsule_z_collider.glb","02854fc19ada834585ec668ba0cc1e44c84796558a0396d8d994bba83631c80c"],["/mesh/🌱️metabolism/📐️trapezoids/⚡️z/🧊️trapezoid-capsule_z.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/📐️trapezoids/🅿️p/💥️trapezoid-capsule_p_collider.glb","47e7030e63d172202ac0b85194ec62fb8b1f7af2dd048e5ef49bb18331632b54"],["/mesh/🌱️metabolism/📐️trapezoids/🅿️p/🧊️trapezoid-capsule_p.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/📐️trapezoids/🐍️s/💥️trapezoid-capsule_s_collider.glb","47e7030e63d172202ac0b85194ec62fb8b1f7af2dd048e5ef49bb18331632b54"],["/mesh/🌱️metabolism/📐️trapezoids/🐍️s/🧊️trapezoid-capsule_s.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/📐️trapezoids/📐️l/💥️trapezoid-capsule_L_collider.glb","02854fc19ada834585ec668ba0cc1e44c84796558a0396d8d994bba83631c80c"],["/mesh/🌱️metabolism/📐️trapezoids/📐️l/🧊️trapezoid-capsule_L.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/📐️trapezoids/🔎️q/💥️trapezoid-capsule_q_collider.glb","02854fc19ada834585ec668ba0cc1e44c84796558a0396d8d994bba83631c80c"],["/mesh/🌱️metabolism/📐️trapezoids/🔎️q/🧊️trapezoid-capsule_q.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/📐️trapezoids/🪝️j/💥️trapezoid-capsule_J_collider.glb","47e7030e63d172202ac0b85194ec62fb8b1f7af2dd048e5ef49bb18331632b54"],["/mesh/🌱️metabolism/📐️trapezoids/🪝️j/🧊️trapezoid-capsule_J.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🔋️cylindric-tambours/🌱️first-storey/💥️cylindric-tambour_first-storey_collider.glb","60b11bc90b86124f9049bcca71456694c9019309a17b7040e78740d310909872"],["/mesh/🌱️metabolism/🔋️cylindric-tambours/🌱️first-storey/🧊️cylindric-tambour_first-storey.glb","9d64fcd5084218ef8abd9e85e3830a162bf4e7a1e23d87e992da2baccb5026d3"],["/mesh/🌱️metabolism/🔋️cylindric-tambours/🏁️last-storey/💥️cylindric-tambour_last-storey_collider.glb","3da87f30aad08eb325c1d7505b12673dbe050c7a3e6bf545bea937b672a1b562"],["/mesh/🌱️metabolism/🔋️cylindric-tambours/🏁️last-storey/🧊️cylindric-tambour_last-storey.glb","8059926b7a9129f928467e9f88ca310c3342118da90937d521ee479e10029333"],["/mesh/🌱️metabolism/🔋️cylindric-tambours/🏠️single-storey/💥️cylindric-tambour_single-storey_collider.glb","730303a1e80061d51423113dff791fc1785da8a7a27914965f6410c9c45126a0"],["/mesh/🌱️metabolism/🔋️cylindric-tambours/🏠️single-storey/🧊️cylindric-tambour_single-storey.glb","73b3059b3452fa3c7c8ff3146a65e4ac105a1a00a97d07f9fc873be7fa155806"],["/mesh/🌱️metabolism/🔋️cylindric-tambours/🧱️standard/💥️cylindric-tambour_collider.glb","f40f5faec767fd7b3e39f9cf90c4258ab09eac0b87b90519be7eab1630cf2ab8"],["/mesh/🌱️metabolism/🔋️cylindric-tambours/🧱️standard/🧊️cylindric-tambour.glb","ee4cdf80b0f1d491200c2496eff9d5562780a088800016f45ee88e51c4e1e623"],["/mesh/🌱️metabolism/🥁️tambours/🌱️first-storey/💥️tambour_first-storey_collider.glb","3a8d94e9886137ebd94615e8364a0f1da486e53fd8ee1ad613e9637bc6c38f68"],["/mesh/🌱️metabolism/🥁️tambours/🌱️first-storey/🧊️tambour_first-storey.glb","8d68f9edfe5c9ab80f05539295b3e2c28bab95b17aafb763fe3c070ac118b139"],["/mesh/🌱️metabolism/🥁️tambours/🏁️last-storey/💥️tambour_last-storey_collider.glb","bb86848090a6b5ee1011c5697f7176b1bf276fb50b0fe8aa6d3ea2a7ff489225"],["/mesh/🌱️metabolism/🥁️tambours/🏁️last-storey/🧊️tambour_last-storey.glb","784b424340292b4fd544bd34d0ecf987f270725601d8178a64c86530484e3f0a"],["/mesh/🌱️metabolism/🥁️tambours/🏠️single-storey/💥️tambour_single-storey_collider.glb","946909be9385ba1da5793a69b3705def6b332a036fde496902f0a69d3c93aa5d"],["/mesh/🌱️metabolism/🥁️tambours/🏠️single-storey/🧊️tambour_single-storey.glb","1e4d3f71a4c1f0e2695c3c45cb36aa44ca1518cc9243956eaac45e5091aeb121"],["/mesh/🌱️metabolism/🥁️tambours/🧱️standard/💥️tambour_collider.glb","f1564e90e7d768ae7b7553d3a0958f6180009c97ba53f0fff65f835664ae7f27"],["/mesh/🌱️metabolism/🥁️tambours/🧱️standard/🧊️tambour.glb","c0846ad829520b4a6d01aacdb3167a99fefa5cf6adbf2504740412331bb38595"],["/mesh/🌱️metabolism/🥚️ellipsoids/↗️slash/💥️ellipsoid-capsule_slash_collider.glb","d736a7f176c68e5c0b69c922ff8c21add2c2ea0658da4a5837d98715969c05be"],["/mesh/🌱️metabolism/🥚️ellipsoids/↗️slash/🧊️ellipsoid-capsule_slash.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🥚️ellipsoids/↘️backslash/💥️ellipsoid-capsule_backslash_collider.glb","fb327f277a12b9cc739898445f93fa3485b8572395b760abfa5de92e9a1f5b63"],["/mesh/🌱️metabolism/🥚️ellipsoids/↘️backslash/🧊️ellipsoid-capsule_backslash.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🥚️ellipsoids/⚡️z/💥️ellipsoid-capsule_z_collider.glb","55375259cb29f11a170b9abe1ca9a5f534708875406df4bb958214ae42b965f2"],["/mesh/🌱️metabolism/🥚️ellipsoids/⚡️z/🧊️ellipsoid-capsule_z.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🥚️ellipsoids/🅿️p/💥️ellipsoid-capsule_p_collider.glb","b54c0f6de13247ea74e4e5a383f02703adb094b44a585701f8212d3c5a3774d7"],["/mesh/🌱️metabolism/🥚️ellipsoids/🅿️p/🧊️ellipsoid-capsule_p.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🥚️ellipsoids/🐍️s/💥️ellipsoid-capsule_s_collider.glb","92e86792cebe24d465f4bb95599c88434d39d87e78c594dbf1fe66f9d2ca0642"],["/mesh/🌱️metabolism/🥚️ellipsoids/🐍️s/🧊️ellipsoid-capsule_s.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🥚️ellipsoids/📐️l/💥️ellipsoid-capsule_L_collider.glb","6cc2706d2bd59c4ae4e98302f9bce821f1ce064205542cfa58733765878c01b3"],["/mesh/🌱️metabolism/🥚️ellipsoids/📐️l/🧊️ellipsoid-capsule_L.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🥚️ellipsoids/🔎️q/💥️ellipsoid-capsule_q_collider.glb","9ee5ac356344dedde3f8387eb31380c43586a4351a8f4057a54c5954af5df1a2"],["/mesh/🌱️metabolism/🥚️ellipsoids/🔎️q/🧊️ellipsoid-capsule_q.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🥚️ellipsoids/🪝️j/💥️ellipsoid-capsule_J_collider.glb","5d861ef4eaa0d12bff00613757c07f76a6f29bc707e9e34d39fd193b224f8a00"],["/mesh/🌱️metabolism/🥚️ellipsoids/🪝️j/🧊️ellipsoid-capsule_J.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/mesh/🌱️metabolism/🧱️bases/⬛️plain-shape/💥️base_collider.glb","12b6c00e442e852c158553d4e58cdbb4cce22f34195676d5261a83c8a88f9cd2"],["/mesh/🌱️metabolism/🧱️bases/⬛️plain-shape/🧊️base.glb","fde5b95753818422b0fe9011c54053210e4ad35adb06ba44f600a777d0669a16"],["/mesh/🌱️metabolism/🧱️bases/🫧️blob/💥️base_blob_collider.glb","7242a14cdd81e0f850ba43b1041bf9fd890fcebae7bf4b9f3963aba70f96e8db"],["/mesh/🌱️metabolism/🧱️bases/🫧️blob/🧊️base_blob.glb","a1822a07e75fb11a84f1c6af4f06c2e70fd7b89a6719291c2c0ec5b79dad6a3c"],["/mesh/🏚️abbau-aufbau/👈️hexagonal-cut-concrete-forest-left.glb","3e7a899f252df311a7f0423f86c1628500f1237f5b63c800564137abe29a9ea2"],["/mesh/🏚️abbau-aufbau/👉️hexagonal-cut-concrete-forest-right.glb","9b2d40c628226706b598e147d9e352aaba5962b070149ae7861f3058938a3853"],["/mesh/🥽️mesh/🧊️placeholder.glb","83468ed88d68d0807682c6cefc4c4fc608bafe0f0da599892d7f1e8d7c92e95f"],["/renderer-modules/canvas-fonts/🔤️MapLabelSans.ttf","6e9112853217f39bc753c94ab0f16fd7dc57fa56003cfb981b0bb7b0c514487f"],["/renderer-modules/compiler-fonts/⌨️LibertinusMono-Regular.otf","c1872d14ecedecc5fbf069ebd778a242c5f20f2687c5443f3409ff0a3b945d0d"],["/renderer-modules/compiler-fonts/📖️LibertinusSerif-Regular.otf","fcf06307a77367394fcb0ccb241e59eea70dba3d732be309647611224679c733"],["/renderer-modules/compiler-fonts/🔤️NotoColorEmoji-subset.ttf","ec69d141e4276776e952ecc10a5bd02f9282c96928de1787c25012fb2a18fb02"],["/renderer-modules/compiler-fonts/🖋️LibertinusSerif-Italic.otf","9a393d63d6e05f620d3dc0190dfd35a8ede58c0808cf0fc9de7fcb9c723e4c24"],["/renderer-modules/compiler-fonts/🧮️LibertinusMath-Regular.otf","ded714b0d3808af527438ed7a85f16933133f66a12104c4a83db4cc248888011"],["/renderer-modules/icon-pack/🔣️.json","55440a37f6f0fc1a747f5e8f2f3b670c0e0bbc14113e00a855a3e5189c101a1d"],["/renderer-modules/package-assets/🧰️framework/🔨️modules/📚️compiler/🌍️world/🔤️fonts/🔤️NotoColorEmoji-subset.ttf","ec69d141e4276776e952ecc10a5bd02f9282c96928de1787c25012fb2a18fb02"],["/renderer-modules/package-assets/🧰️framework/🔨️modules/🖼️assets/🔣️icons/🤖️generated/🔤️shortcodes/🔣️.json","55440a37f6f0fc1a747f5e8f2f3b670c0e0bbc14113e00a855a3e5189c101a1d"],["/renderer-modules/package-assets/🧰️framework/🔨️modules/🖼️canvas/🖼️assets/🔤️MapLabelSans.ttf","6e9112853217f39bc753c94ab0f16fd7dc57fa56003cfb981b0bb7b0c514487f"],["/service-worker-register.js","429d8161849a48aa9bfa643abed08d9ef18e05e5f0bb11a7e3cae969abb950aa"],["/share/preview.png","44236299d5cf307781d8dccc20b00eb63e9de9256e546bf80edc55f3950fad32"],["/🌐️.html","cc6b325943d234b567a996d2f3499080bf3cadae19b36c488ed2907a1829d2bd"],["/🔌️plugin-modules/🧵️shard/🟨️shard-worker.js","98769fd5c82fa62594535f33b9306f1fcfe5daf64fdc407613970bfa5c537e8d"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/cli.js","281118847862a8d4c4aeae1a5316cf1dfec634490033f9a18db2567f407bcde9"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/clocks.js","bcccb3a0ba361da0731294cd7bfe05d0c081bcc28e9bd4d45cdba9518541acf5"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/common.js","13f126e02c3d50f82a49b132837aa588600fc907321141d535e7c4a7e7ee0290"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/config.js","40c60a11b1841f461436b11a2ff3318feac4a496bb18a0688a3980e15cff181d"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/environment.js","4b9daf18432ded5e09367ead23abcb5e85bb49ae6fa3b25bc24b8d6ddc7bf1e1"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/filesystem.js","40b57ec8c13c4d7966e29741cf01ddfa3e66aa94c6179d5aadaa4a0b0233ca67"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/http.js","4583efa457046a19c7ef4bf5d04295386d30bb3d2ff62f3148d8338135cf7560"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/in-memory-filesystem.js","0872da9d62b2a9d3653a30bc56d0065ce2730752411c9a7b39facbbaf8315441"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/in-memory-http.js","1d42ab129d9a5026da2070e4d11abe10af89da6706746c7e43bd12fae66f06c2"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/in-memory-sockets.js","8dd750fa60b55befe6c52ec2ec6c32d8edbb886c80f9446b5b920f3dd2dea1be"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/index.js","5a678d2657d51266936e22759cd88335ccc625a9f91ac5a4af244ef975005799"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/io.js","fd078daff36bf8fa68c03c8de3c06e54b74a62207838f076d8e48c603879606e"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/opfs-filesystem.js","fe98f84947ec9ae9f0a7e1ad6fa88148c44b4801ac7e48d4d17d0ee3814a48d8"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/random.js","0f70a30c6e57f3b253e3a8c13c6b8b01947e40596266df8406d31bd7989f27cd"],["/🔌️plugin-modules/🪞️vendor/🤝️bytecode-alliance/🪟️preview2-shim/sockets.js","b3f196e0f8e413b90098539c88760a0a27083d817a57e511fc5c92eff002fe8c"],["/🔌️plugin-modules/🪵️sourcing/semio_hub_sourcing_component.core.wasm.gz.bin","5652c6ecbb333fc1456613fb45431bfb0e48db3107080fc675006219baeef5fa"],["/🔌️plugin-modules/🪵️sourcing/semio_hub_sourcing_component.core2.wasm.gz.bin","3e4f1a15ac0b5dd64700548524f0dfaf346f31c9cc21ca66437e4891cec51280"],["/🔌️plugin-modules/🪵️sourcing/semio_hub_sourcing_component.core3.wasm.gz.bin","6a0595d96e52a778d36a91f4ee70fefaa9ce9d3fd2e2b366c604ba71e7e41f4f"],["/🔌️plugin-modules/🪵️sourcing/semio_hub_sourcing_component.js","adcd070c9b00c687b50439c18f441994d676c04bc2511f6c2d07622dd5e25f5c"],["/🔌️plugin-modules/🪵️sourcing/🌉️bridge.js","f0d1c8a5ec5e126914a0b2cb1eca920becf111b3769912533402c63bc325c982"],["/🔌️plugin-modules/🪵️sourcing/🔣️.json","bc34c9887ee6b8b55452ec3b03582b4c39e5c7531c3e0e5b65acf0e1356e4f3c"],["/🔌️plugin-modules/🪵️sourcing/🛂️.descriptor.semio","6615ed50446ab17a9839bb04cd40b38a3d9f12a1ede59cc1fecf7fc3a62ad5f8"],["/🔌️plugin-modules/🪵️sourcing/🟨️.js","cf2784df0afb06056246f02f3f3bcaf6a7f98d32a54a6d7d2fef7afee4116343"],["/🔌️plugin-modules/🪵️sourcing/🧾️receipt.json","3ccea4a66573c3ee37603da6670220d7400beb7b7a1978e9ef1122984055b6e7"],["/🔖️favicon.ico","a54bfa1076d71cc4f34810cc64506b52deb537ad3a07589ca1a1a4c07ed96399"],["/🖼️assets/👆️cursor/↔️ew-resize/☀️light.svg","57e0e84534cec10a045f6de0b25bff009d5d9247c7684cf0dc2b2b4f9ba1967b"],["/🖼️assets/👆️cursor/↔️ew-resize/🌙️dark.svg","fd711a32ab7d062f5401f4c83166469744ec1a2bb054074a4133ea3fa389c455"],["/🖼️assets/👆️cursor/↕️ns-resize/☀️light.svg","9cdd6f4c5a57f66b900626ec960c40d6347407210bbe9264ddc135eedd43ecaa"],["/🖼️assets/👆️cursor/↕️ns-resize/🌙️dark.svg","80a179dae1e4494083b93ad21941d38b39228251b427eb17498e554a2bc623a2"],["/🖼️assets/👆️cursor/↗️nesw-resize/🌙️dark.svg","0d8492a1a00354e9c01bff823b35996ba53df720560f49ed8974c4593d82a2af"],["/🖼️assets/👆️cursor/↘️nwse-resize/☀️light.svg","bb1b0ff7850104d24d46f5ef20d2bc984a54f1b9380990d7726e3855b0931917"],["/🖼️assets/👆️cursor/↘️nwse-resize/🌙️dark.svg","9365f90dc5b39b8f1582ae0b1e33b0f038fb39385f4745a6d22f2fb6e09fcc63"],["/🖼️assets/👆️cursor/☑️selectable/☀️light.svg","7d53027470ab0b0d74b3e555dc6c62634bd8b5055392aca33eca10a13a09dbd6"],["/🖼️assets/👆️cursor/☑️selectable/🌙️dark.svg","d6205fb1742c1486bdb9c7de449da593b065545db71476d91f5af84b3cc38ffe"],["/🖼️assets/👆️cursor/✊️grabbing/☀️light.svg","4c336f725feb9ae795d29281c5e9df3a27a6a6c8d56587eae8554014e18c31a0"],["/🖼️assets/👆️cursor/✋️grab/☀️light.svg","44e4eb60cd57e6f7ce2e57af8a085d3eaa23375ac87adb32c767e54369efe16d"],["/🖼️assets/👆️cursor/✋️grab/🌙️dark.svg","e23b81fe8d26806ff20a374633d3baa752fa1e5bb20aaf830d25b613b151267a"],["/🖼️assets/👆️cursor/🎯️crosshair/☀️light.svg","10f6eb23295185bfc446e38241287dd21b3cd6a84b592207caaf535d32b1a2a3"],["/🖼️assets/👆️cursor/🎯️crosshair/🌙️dark.svg","573e2ebf912bd82c52417817a1f455b03fadff47b24966e8152d888c8baa958e"],["/🖼️assets/👆️cursor/👆️pointer/☀️light.svg","0defc2ba589a77821255736ef4cb0728ba8e4fcb65e2f29f9f165fffc7e7fb1b"],["/🖼️assets/👆️cursor/👆️pointer/🖋️dark-source.svg","579b8cfac923f6ec5ac56077b14b0721dd7caa1f8b5577b1932669143a890fdf"],["/🖼️assets/👆️cursor/🖱️default/☀️light.svg","d5926b93a436d5b01548d993387614fcf9634e9d08ecf2d00db3d1759ec80ce2"],["/🖼️assets/👆️cursor/🖱️default/🌙️dark.svg","3de1d11a8023823aa903f5f8a27a0b174841e2f6e80bb26680454f6088a998ff"],["/🖼️assets/👆️cursor/🚫️not-allowed/☀️light.svg","479163576971e861e0e81dc4efbf1edb0f463d2e1531d8792551d2ed02eb0eac"],["/🖼️assets/👆️cursor/🚫️not-allowed/🌙️dark.svg","8d4804bc9b548989ed26d8db15b38272e11bf1cabf9a30829bcba23663fdd10a"],["/🖼️assets/👆️cursor/🧭️move/✏️light-source.svg","93ad9c24b72e5ab1ea6128a5abdeeff9e0e97fa3b036d038857a1dec213c9744"],["/🖼️assets/👆️cursor/🧭️move/🌙️dark.svg","c0200c04cde53115c153ef9511ef04260e93826dc601103780ed100d642c50e9"],["/🖼️assets/👆️cursor/🪭️foldable/☀️light.svg","65bd5b3f031488aad72fdc9c34f1ddd13fb322f86c3d8867d29969d790585040"],["/🖼️assets/👆️cursor/🪭️foldable/🌙️dark.svg","33d9755d764d4a4f7a22083f2f3c435674746e77b044cf14ad1b12b81ac64aa2"],["/🖼️assets/🔤️fonts/⌨️share-tech-mono/🏛️latin/📖️regular/🗜️compressed.woff2","41e6b9f297f7d9a2df2aaa274092f76d2f72711a15ca455f7f4f4f92caf16b72"],["/🖼️assets/🔤️fonts/😀️noto-emoji/🌍️regions/📖️regular/🗜️compressed.woff2","98859e42c1e96017c640e297e566c0078f49e19ef37dff70026da32a1923260f"],["/🖼️assets/🔤️fonts/😀️noto-emoji/🌐️complete/📖️regular/🗜️compressed.woff2","8500fcdc13b67bc10420c0adec5399f1ce9e30116babac07b3437a8b96ab09dc"],["/🖼️assets/🔤️fonts/😀️noto-emoji/🌿️nature/📖️regular/🗜️compressed.woff2","44c3150bbd3093574e7c03d1f381996899073129a061dd631102a231ce8ea7cd"],["/🖼️assets/🔤️fonts/😀️noto-emoji/🍽️food/📖️regular/🗜️compressed.woff2","42003afe1a95100ced020d0d6f83545a03fc78af3f74aea468f5f6d36950fd14"],["/🖼️assets/🔤️fonts/😀️noto-emoji/🎯️activities/📖️regular/🗜️compressed.woff2","a9b6a6de69dd320861f0918e6317f7e893f53f61884126f91271d88ccfd0adb6"],["/🖼️assets/🔤️fonts/😀️noto-emoji/🔗️joined-forms/📖️regular/🗜️compressed.woff2","a30505e73ddd37d3f3317663aa809a264dc2c6f841dc561d58441a9e729b0135"],["/🖼️assets/🔤️fonts/😀️noto-emoji/🔣️symbols/📖️regular/🗜️compressed.woff2","dea9e72a5a998656a85ee574216e43b55f65785b47bffa41561e6881f92de53c"],["/🖼️assets/🔤️fonts/😀️noto-emoji/😀️faces/📖️regular/🗜️compressed.woff2","d21273fd1d5cb812c44a1ca5fc41de5049b6ba8b07ed821de056336c02899b15"],["/🖼️assets/🔤️fonts/😀️noto-emoji/🚩️flags/📖️regular/🗜️compressed.woff2","abf153413da680aeb69b5fc1fbe14b6808be8eb61855cb5350f79702a7f7c8bb"],["/🖼️assets/🔤️fonts/😀️noto-emoji/🧑️people/📖️regular/🗜️compressed.woff2","5ce7d4a89e1b3e3ae88625ab1fd70b84bd97f52bb894a66c1624622a07a996f9"],["/🖼️assets/🔤️fonts/😀️noto-emoji/🧰️objects/📖️regular/🗜️compressed.woff2","c35c764cdeab16a5487bf48ffeecd174faeac7f2a2de5e1f12a80a817cb6a3ab"],["/🖼️assets/🔤️fonts/😀️noto-emoji/🧳️travel/📖️regular/🗜️compressed.woff2","ede5d2e88744d1e2491827d895d66c0be5f98b5d55bbd82e87f5f09bee69c545"],["/🖼️assets/🔤️fonts/😀️noto-emoji/🪉️supplement/📖️regular/🗜️compressed.woff2","1d522d08fd0fa573c5802684a4cb6c0200210705786e4a26ae2a31b7b709a519"],["/🖼️assets/🔤️fonts/🚀️anta/➕️latin-ext/📖️regular/🗜️compressed.woff2","b31ff3a632a1e4df08964049db703cdaf091aca674c44514a8d528e7839df40b"],["/🖼️assets/🔤️fonts/🚀️anta/🏛️latin/📖️regular/🗜️compressed.woff2","f9ade076fedfdbe84bf33b952c796e8dd8144b85e3a79f9f5cfa128ac2fc06cc"],["/🖼️assets/🔤️fonts/🚀️anta/🔣️symbols/📖️regular/🗜️compressed.woff2","00e8f758a05ab20500f9000e2e995beb7df1f7c5b0ec230958a4f8e7b70bc271"],["/🖼️assets/🔤️fonts/🚀️anta/🧮️math/📖️regular/🗜️compressed.woff2","9f00923f9b73eb33d61d3278a6379ee960ec1548599d945d37c244b3f02cb05d"],["/🖼️assets/🔤️fonts/🧱️kelly-slab/➕️latin-ext/📖️regular/🗜️compressed.woff2","ce508a8d017e586bdf7c8c984eb2e78817550a6ab917a7077f048157f4a0995c"],["/🖼️assets/🔤️fonts/🧱️kelly-slab/🏛️latin/📖️regular/🗜️compressed.woff2","508677a72cd12739a71008d083096cfd96c1c35641275861a1e62ee394367f4a"],["/🖼️assets/🔤️fonts/🧱️kelly-slab/🪆️cyrillic/📖️regular/🗜️compressed.woff2","39382b33e0b3388c735c107e359c264de4cf2152b63e4e5d58b81693640e69e4"],["/🛡️favicon.svg","912c1dd47473c023facf1635ff1ad21edb4a5811dd5cf91f640327282c1825f9"],["/🧶️bundles/✍️editor/⚙️engine-DUCjfuYu.wasm","c0b815aab55be19cfc4aa9d05d881ef5d0d02252ee9a80cb7a72881de60ed916"],["/🧶️bundles/✍️editor/🌉️bridge-BC4R8F_2.js","16bf42c75f1735da03bf2a6246aacb199bea15bea78bc6182f03f59a531bd765"],["/🧶️bundles/🌊️flow/🏃️runtime-GESb-0x2.js","6df1b40d6351a7b78f63271a8c4e45803c142dc13a5cd3e102f6d0680d33dc71"],["/🧶️bundles/🌊️flow/🕳️absent-core-wzZvEfoI.js","d20a7efdcb49696cc72ccfd7aef8fb248e92306550787ffe012e044330aabd03"],["/🧶️bundles/🌊️flow/🧱️absent-bindings-wzZvEfoI.js","d20a7efdcb49696cc72ccfd7aef8fb248e92306550787ffe012e044330aabd03"],["/🧶️bundles/🎨️host-styles-Tpf2YrLy.css","dd2ab46b15f0f9fbf2baeef18657a244f8cac749f8835f683bc3eb7fa06cadbb"],["/🧶️bundles/🎮️playground-boot-SWY7Hww1.js","14912182951090a9d465012aa775eba243993c8b4aaa20bcfe901e09b1290bba"],["/🧶️bundles/📇️plugin-registry-BYk6LfQS.js","8a688dfb48531c6e28673782125777a7ab095550a476c742c2fccddab502c42d"],["/🧶️bundles/📑️pdf/🔎️reader-B9xD6m9y.js","cfaac35498fb2af8db07985aefb88e07cf3d44edc6eef31bed8bf03613b80ea2"],["/🧶️bundles/📑️pdf/🔗️worker-address-DTGPcykt.js","343136cc689406d6aa59dcc8c435a81f74acfbc35a1839f6c4fc9565897461eb"],["/🧶️bundles/📑️pdf/🧵️worker-iDqQPrd3.mjs","52fadd5b81b6abd1eb665bab0c3749a8ad6a293fcb6ee9d9e0309f29d4f82619"],["/🧶️bundles/🔌️plugin-source-BkKMUZnX.js","d8573b72aa77868accb11b56e3554f1ae9a13e036fdf09cb6b27b2c1f3f7d9d9"],["/🧶️bundles/🔏️foundation-DaLiiutB.js","08cd44f7e5ad859bdad2f069211570db73da295d0f997ba7e4b180635314007e"],["/🧶️bundles/🔤️fonts/⌨️typewriter/🌐️web-C0xS9mPB.woff","e14fed02b1aba7ce9f5afd5844b5d0321b22351febc720e0de8b8723527609f7"],["/🧶️bundles/🔤️fonts/⌨️typewriter/🔤️outline-D3Ib7_Hf.ttf","f01f3e87d9c6a61c0c081ceb577abd864eb00a612f7ac1620dd6915fad2ef5aa"],["/🧶️bundles/🔤️fonts/⌨️typewriter/🗜️compressed-CO6r4hn1.woff2","71d517d67827787cfabdf186914cc3358eda539e37931941f2b2fd4a21f68c0b"],["/🧶️bundles/🔤️fonts/♾️ams-symbols/🌐️web-DMm9YOAa.woff","30da91e84c893f875e252689faebdc590b2871145e8adc7f9a9d4dbd8ce0b251"],["/🧶️bundles/🔤️fonts/♾️ams-symbols/🔤️outline-DRggAlZN.ttf","68534840bcfdd2bffb6f0e8deb48684dd01e7f04ea2813267577afb906de1d13"],["/🧶️bundles/🔤️fonts/♾️ams-symbols/🗜️compressed-BQhdFMY1.woff2","0cdd387c9590a1a9f9794560022dbb59654a7d86f187aa0c81495ad42d3a7308"],["/🧶️bundles/🔤️fonts/✒️script/🌐️web-D5yQViql.woff","d96cdf2b3bdd4d64a8fd5f74a4c467f123a8a73931cd435889f08ffaf9bf947a"],["/🧶️bundles/🔤️fonts/✒️script/🔤️outline-C5JkGWo-.ttf","1c67f068fea8bb09bf099c088b1cf64bd27516a6e07f4684344873564bb66a67"],["/🧶️bundles/🔤️fonts/✒️script/🗜️compressed-D3wIWfF6.woff2","036d4e95149b69ff9bcc0cd55771efeb25ffa3947293e69acd78d5ac328c684b"],["/🧶️bundles/🔤️fonts/🏰️fraktur/⚖️regular/🌐️web-Dxdc4cR9.woff","5e28753be717dac97f559f49bc10be9cf3c124ddcabda6659d11cb68febc6463"],["/🧶️bundles/🔤️fonts/🏰️fraktur/⚖️regular/🔤️outline-CB_wures.ttf","1e6f9579e90e2cac37f8f60a597c436e075c114385652b7cbeb0dec0421291b3"],["/🧶️bundles/🔤️fonts/🏰️fraktur/⚖️regular/🗜️compressed-CTYiF6lA.woff2","51814d270d06ff0255dba0799994fa4d8c84d11f09951d47595f4abb1f3602dc"],["/🧶️bundles/🔤️fonts/🏰️fraktur/💪️bold/🌐️web-BsDP51OF.woff","9be7ceb88004ab8ad124082246fbfcca4091e36385d4ec6ed1df67375dad50fb"],["/🧶️bundles/🔤️fonts/🏰️fraktur/💪️bold/🔤️outline-BdnERNNW.ttf","9163df9c7122432e6495b4229fa9071cf9ae86a758ae5efc4924ec2e1a6dbce1"],["/🧶️bundles/🔤️fonts/🏰️fraktur/💪️bold/🗜️compressed-CL6g_b3V.woff2","74444efd593c005e3f4573b44524704c0af0a937fe911cca9e94068d0d140d3f"],["/🧶️bundles/🔤️fonts/📏️stretch/1️⃣size-one/🌐️web-C195tn64.woff","c943cc986384f59e86bea5fd7dc50a9c4dfe567a7c05eb40d6790720dead97c9"],["/🧶️bundles/🔤️fonts/📏️stretch/1️⃣size-one/🔤️outline-Dbsnue_I.ttf","95b6d2f1a50173bfedb8c63e1d1c99b10427d0a4df4201cb44513b226951a22b"],["/🧶️bundles/🔤️fonts/📏️stretch/1️⃣size-one/🗜️compressed-mCD8mA8B.woff2","6b47c40166b6dbe21a5dfca7718413f2147fd2399be1ba605d8ad39cedf25dfe"],["/🧶️bundles/🔤️fonts/📏️stretch/2️⃣size-two/🌐️web-oD1tc_U0.woff","2014c523c3210bcc166648c4d4cc57f05b747df07a24277bf71c51e67dc79e3d"],["/🧶️bundles/🔤️fonts/📏️stretch/2️⃣size-two/🔤️outline-B7gKUWhC.ttf","a6b2099fb555c60e3a0db3a08842ebf1d732c6eb4e4bf44913613bed4fc4e39b"],["/🧶️bundles/🔤️fonts/📏️stretch/2️⃣size-two/🗜️compressed-Dy4dx90m.woff2","d04c54219f9eaec6d4d4fd42dfb28785975a4794d6b2fc71e566b9cd6db842dd"],["/🧶️bundles/🔤️fonts/📏️stretch/3️⃣size-three/🌐️web-CTq5MqoE.woff","6ab6b62e9b62dae2c00dd90f791bd10950be0ecc3490d7d6045f51c2e8fe0949"],["/🧶️bundles/🔤️fonts/📏️stretch/3️⃣size-three/🔤️outline-DgpXs0kz.ttf","500e04d54f0d51666332c9d2089aa803be22aa878eca539e59fa53c6e522b082"],["/🧶️bundles/🔤️fonts/📏️stretch/4️⃣size-four/🌐️web-BF-4gkZK.woff","99f9c6750b489c9462bf04900bd3f939df9b829339daaaaa99ef5495cdddea58"],["/🧶️bundles/🔤️fonts/📏️stretch/4️⃣size-four/🔤️outline-DWFBv043.ttf","c647367d1dd4e162468717d020e1fc0f1dc5c26ebfdffbe55261713bf88c5877"],["/🧶️bundles/🔤️fonts/📏️stretch/4️⃣size-four/🗜️compressed-Dl5lxZxV.woff2","a4af7d414440a1c1790825cfb700cf9cf43b0f2c4b04f0ebc523011ad9853ec0"],["/🧶️bundles/🔤️fonts/📖️main/↗️italic/🌐️web-BMLOBm91.woff","f1d6ef86f3b11a528bd5185199bd2443ecb2b0dead96d88674b5a2c12be24bdf"],["/🧶️bundles/🔤️fonts/📖️main/↗️italic/🔤️outline-3WenGoN9.ttf","0d85ae7cc30f23790a7f1a58c4a112fdca8aae769b6ba11429af1d98b1b6cb3a"],["/🧶️bundles/🔤️fonts/📖️main/↗️italic/🗜️compressed-NWA7e6Wa.woff2","97479ca6cce906abc961ecac96faa5f9ca2e61b8e7670d475826bcdee9a7c267"],["/🧶️bundles/🔤️fonts/📖️main/⚖️regular/🌐️web-Dr94JaBh.woff","c6368d87e8a1a3a5d337623d83d8dc4b868f242a9ad476237d6f8d1e0f168cdc"],["/🧶️bundles/🔤️fonts/📖️main/⚖️regular/🔤️outline-ypZvNtVU.ttf","d0332f52868370fd83ae7fa46470f90c8f2eab2fcf12bc4f88080b340c95a830"],["/🧶️bundles/🔤️fonts/📖️main/⚖️regular/🗜️compressed-B22Nviop.woff2","c2342cd8b869e01752a9321dc17213fc40d4d04c79688c1d43f2cf316abd7866"],["/🧶️bundles/🔤️fonts/📖️main/✍️bold-italic/🌐️web-SpSLRI95.woff","a6f7ec0d846ac7ad975adb8959c37ed49b94acbc4ae436db9ce9e20287e4a64c"],["/🧶️bundles/🔤️fonts/📖️main/✍️bold-italic/🔤️outline-DzxPMmG6.ttf","70ee1f64a20f2048c21940ef46d0144fd215baa953ca69afd1e31e98544f708f"],["/🧶️bundles/🔤️fonts/📖️main/✍️bold-italic/🗜️compressed-DxDJ3AOS.woff2","99cd42a3c072d918f2f44984a807cf7aa16e13545fd0875fc07c6c65f99e715b"],["/🧶️bundles/🔤️fonts/📖️main/💪️bold/🌐️web-Jm3AIy58.woff","c76c5d696297d51b9cb1639c7da4334f0e7dec81b42b11213b5e25ef671bb822"],["/🧶️bundles/🔤️fonts/📖️main/💪️bold/🔤️outline-waoOVXN0.ttf","138ac28d1663b3037e9c5f52371fa5c63d8324f4a38d22cd573e6ea3a3fd0cf8"],["/🧶️bundles/🔤️fonts/📖️main/💪️bold/🗜️compressed-Cx986IdX.woff2","0f60d1b897938ec918c8ce073092411baf9438f6739465693ff18b0f9d20b021"],["/🧶️bundles/🔤️fonts/🔠️sans-serif/↗️italic/🌐️web-DN2j7dab.woff","91ee67500cc0129aa0ace3ac5c61ff1692102f0f31d02b69347fba35dcb75bf2"],["/🧶️bundles/🔤️fonts/🔠️sans-serif/↗️italic/🔤️outline-YYjJ1zSn.ttf","3931dd81faed86ba021bb2bbdc36f5bed9a38d6b4f4077aca59b265aa1b02083"],["/🧶️bundles/🔤️fonts/🔠️sans-serif/↗️italic/🗜️compressed-C3H0VqGB.woff2","00b26ac825e2095056396e0553b8ac26d3f8ad158c3826e28b4c45b385c4714a"],["/🧶️bundles/🔤️fonts/🔠️sans-serif/⚖️regular/🌐️web-CS6fqUqJ.woff","11e4dc8a6471ff6d6ee561d53d10fde8f7489e798257ff449c5d37c197435605"],["/🧶️bundles/🔤️fonts/🔠️sans-serif/⚖️regular/🔤️outline-BNo7hRIc.ttf","f36ea897e19f4a2e571d1e900e4e3710e438deb05a842486045ba0a3e616a4ad"],["/🧶️bundles/🔤️fonts/🔠️sans-serif/⚖️regular/🗜️compressed-DDBCnlJ7.woff2","68e8c73ef42afd3ccec58bf0fba302cce448938e7fc020a5e31f8a952eee1342"],["/🧶️bundles/🔤️fonts/🔠️sans-serif/💪️bold/🌐️web-DbIhKOiC.woff","ece03cfd83e22c212cdef66feb8442d25a083beb988db3f1883f3f9738d750ba"],["/🧶️bundles/🔤️fonts/🔠️sans-serif/💪️bold/🔤️outline-CFMepnvq.ttf","1ece03f79f95277d57dc7f6b435a74e1379b0d46104a8530286b60ff49369ea0"],["/🧶️bundles/🔤️fonts/🔠️sans-serif/💪️bold/🗜️compressed-D1sUS0GD.woff2","e99ae51144bf1232efcc1bfe5add36262c6866b0faab24fa75740e1b98577a62"],["/🧶️bundles/🔤️fonts/🖋️calligraphic/⚖️regular/🌐️web-CTRA-rTL.woff","3398dd02302557a793f2863f88e02d96ce10df2abffa07c8e9fa90775116e65c"],["/🧶️bundles/🔤️fonts/🖋️calligraphic/⚖️regular/🔤️outline-wX97UBjC.ttf","ed0b74372feefcbb9c0666b2e210da37b7e49fa7fbbf3eeb11db5f693dacfbb7"],["/🧶️bundles/🔤️fonts/🖋️calligraphic/⚖️regular/🗜️compressed-Di6jR-x-.woff2","5d53e70ad607c2352162dec9e0923fb54ecdafaccbf604cd8dcf7d00facb989b"],["/🧶️bundles/🔤️fonts/🖋️calligraphic/💪️bold/🌐️web-BEiXGLvX.woff","1ae6bd7475590e97e7f145a89e09ccde322f7a6bc0b91607b1c8b8ee28290fed"],["/🧶️bundles/🔤️fonts/🖋️calligraphic/💪️bold/🔤️outline-ATXxdsX0.ttf","07d8e303ce4fc12b4bb54f1004170dd190a1f3db45d400fe68060df3e0897268"],["/🧶️bundles/🔤️fonts/🖋️calligraphic/💪️bold/🗜️compressed-Dq_IR9rO.woff2","de7701e42cf1f4cf0b766c03fb27977207eee2f4fd5d76fa82188406da43ea4c"],["/🧶️bundles/🔤️fonts/🧮️math/↗️italic/🌐️web-DA0__PXp.woff","8a8d244581371912b8f3f5a23e2437cb2a59cd9bcaebb0346e722c05737a2571"],["/🧶️bundles/🔤️fonts/🧮️math/↗️italic/🔤️outline-flOr_0UB.ttf","08ce98e51b04d58945a301e639e02b6998af29fdfd61a7b8afdd07bbfc479d4a"],["/🧶️bundles/🔤️fonts/🧮️math/↗️italic/🗜️compressed-t53AETM-.woff2","7af58c5ec8f132a2ddde9027c6d7814decce4d3b822a11192a42a20e2e973264"],["/🧶️bundles/🔤️fonts/🧮️math/✍️bold-italic/🌐️web-iY-2wyZ7.woff","850c0af5c2238497febaf5e461d880bf458c341f42f4f330f1b1ab5698b1998e"],["/🧶️bundles/🔤️fonts/🧮️math/✍️bold-italic/🔤️outline-B3XSjfu4.ttf","f9377ab0271cda59af24bcffbd46a4d0c8a3572ffafdbb38de2ad5ea7b0d5ee5"],["/🧶️bundles/🔤️fonts/🧮️math/✍️bold-italic/🗜️compressed-CZnvNsCZ.woff2","dc47344dbb6cb5b655c8460d561f4df5f501b90c804ad3c6cec65fe322351ab1"],["/🧶️bundles/🕸️graph/⚙️engine-CbSAOzH4.wasm","4e13ef84e8ea252bd02385d45198852987886525355deb6c4c8c4dee317dfe92"],["/🧶️bundles/🕸️graph/🌉️bridge-CfffNJIj.js","d14c0950b1cd33bb2f53eb3a0cd738379929fbfe4a0ce9786737511df228fc99"],["/🧶️bundles/🖌️runtime-styles-BnuhLJ6X.css","1243b61a71923367ce620fb944427c80c9b03e863e18374fcf4f74d6d06f63fc"],["/🧶️bundles/🖥️runtime-DTMgTEjE.js","a16e9e1bb1664a3007335647c81827d6bde60eb8b9aa8bc8ac05a6af854cf21d"],["/🧶️bundles/🗄️plugin-module-store-BqMG6sC1.js","bc4b27ab16faf8574a351698231560ab1c99f900c8036836c4d9ec9249dc0989"],["/🧶️bundles/🗺️surface/⚙️engine-BwfkhwH2.wasm","a857ee67469f043c26faa1856c6ec423dc8cb280feb40264bcb71734d8c8169e"],["/🧶️bundles/🗺️surface/🌉️bridge-CG6Yn6do.js","dd7dc11d82a62640f613e3376b01c08fbfadc98383ed2a97e45c07b8763e7881"],["/🧶️bundles/🚀️bootstrap-BmaacE_e.js","8a406fe2e9f27b1f8dfe2a8c0a986f8a2189b2529b1e2ec05a50ae25a52139ac"],["/🧶️bundles/🧊️model-decoders/🐉️draco/🌉️wrapper-DxJM36Ib.js","e8049906ef3f8f75d3456c22a3f31bfdfe5b5b5bd09ccdec613b9e9a49d554d8"],["/🧶️bundles/🧊️model-decoders/🐉️draco/🔌️loader-ChgmLtO0.js","21a05f66fa6e728c4f87b12a5c1224083a9333a9dfe21de2e2e8bf92ba86f5c3"],["/🧶️bundles/🧊️model-decoders/🐉️draco/🟨️fallback-fzg4nYZr.js","30e4d486fa020737af10e3c56197693e5b904bdc05b8bfa5d7b06751dec6da04"],["/🧶️bundles/🧊️model-decoders/🕸️meshopt-BkEQAzru.js","faadf24c3ffbc0169b6d6b40e66e248895041532a4bfd544e728422e51be5097"],["/🧶️bundles/🧊️model-decoders/🖼️basis/🔌️loader-DEWMfbYl.js","dddbbd59d46c05f6ba17c040dded35cf69d9784377de3fe592700a8dfc5a8c77"],["/🧶️bundles/🧊️model-decoders/🖼️basis/🧵️worker-o4Hde_L7.js","8478b5b6d6b74e7d3082b89f6417321d8d1dc0307f2b30d4484bb11b441696a1"],["/🧶️bundles/🧒️browser-actor-FTFZA0so.js","8c4069e7db1e67b305876b14ec5d1e3fb0352b3ea9236b9ff0d0e527d3e49cce"],["/🧶️bundles/🧮️math-typesetting/🎨️styles-Bjwildhm.css","5eb78150fee7fd941969f2f104e0e0a003c938db153945e86dd47748827ae2d5"],["/🧶️bundles/🧮️math-typesetting/🔣️renderer-HP8lGamR.js","0b89c21cb463fd8180e300cb79a3e9e538accb78df5bdec67f0cbba4bdb7949e"],["/🧶️bundles/🧵️backbone-worker-DU0iSR-g.js","a556d445c5bb1b1b5109295af16d5547cf1f72ed67316fec04fe8da60b743e83"],["/🧶️bundles/🪝️host-ports-DPZWF-uH.js","c4f010c3d4e6c05e172d89b6047f08fee4fa3861dc40c25b1999949ea2eb7eec"]]);
const SHELL = ["/index.html","/🔖️favicon.ico","/🛡️favicon.svg","/🧶️bundles/🎨️host-styles-Tpf2YrLy.css","/🧶️bundles/🎮️playground-boot-SWY7Hww1.js","/🧶️bundles/📇️plugin-registry-BYk6LfQS.js","/🧶️bundles/🔏️foundation-DaLiiutB.js","/🧶️bundles/🚀️bootstrap-BmaacE_e.js","/service-worker-register.js"];
const SUPPLEMENTAL_ENTRIES = new Map([]);
const HANDOFFS = new Map([]);
const CORE_QUERIES = new Map([["/🔌️plugin-modules/🪵️sourcing/semio_hub_sourcing_component.core.wasm.gz.bin",["?h=dd036cbb6b6d75fdb01991e467a52788"]],["/🔌️plugin-modules/🪵️sourcing/semio_hub_sourcing_component.core2.wasm.gz.bin",["?h=dd036cbb6b6d75fdb01991e467a52788"]],["/🔌️plugin-modules/🪵️sourcing/semio_hub_sourcing_component.core3.wasm.gz.bin",["?h=dd036cbb6b6d75fdb01991e467a52788"]]]);
const LARGE = new Set(["/🔌️plugin-modules/🪵️sourcing/semio_hub_sourcing_component.core.wasm.gz.bin","/🧶️bundles/✍️editor/⚙️engine-DUCjfuYu.wasm","/🧶️bundles/📑️pdf/🧵️worker-iDqQPrd3.mjs","/🧶️bundles/🕸️graph/⚙️engine-CbSAOzH4.wasm","/🧶️bundles/🖥️runtime-DTMgTEjE.js","/🧶️bundles/🗺️surface/⚙️engine-BwfkhwH2.wasm","/🧶️bundles/🧵️backbone-worker-DU0iSR-g.js"]);
function incrementalSha256V1() {
  const primes = [];
  for (let candidate = 2;primes.length < 64; candidate++)
    if (primes.every((prime) => candidate % prime !== 0))
      primes.push(candidate);
  const fraction = (value) => Math.floor((value - Math.floor(value)) * 4294967296), k = Uint32Array.from(primes, (prime) => fraction(Math.cbrt(prime))), h = Uint32Array.from(primes.slice(0, 8), (prime) => fraction(Math.sqrt(prime))), w = new Uint32Array(64), tail = new Uint8Array(64);
  let filled = 0, total = 0;
  const rotate = (x, n) => x >>> n | x << 32 - n, compress = (bytes, at) => {
    for (let i = 0;i < 16; i++)
      w[i] = bytes[at + 4 * i] << 24 | bytes[at + 4 * i + 1] << 16 | bytes[at + 4 * i + 2] << 8 | bytes[at + 4 * i + 3];
    for (let i = 16;i < 64; i++) {
      const a = w[i - 15], b = w[i - 2];
      w[i] = w[i - 16] + (rotate(a, 7) ^ rotate(a, 18) ^ a >>> 3) + w[i - 7] + (rotate(b, 17) ^ rotate(b, 19) ^ b >>> 10);
    }
    let a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], x = h[7];
    for (let i = 0;i < 64; i++) {
      const first = x + (rotate(e, 6) ^ rotate(e, 11) ^ rotate(e, 25)) + (e & f ^ ~e & g) + k[i] + w[i], second = (rotate(a, 2) ^ rotate(a, 13) ^ rotate(a, 22)) + (a & b ^ a & c ^ b & c);
      x = g;
      g = f;
      f = e;
      e = d + first | 0;
      d = c;
      c = b;
      b = a;
      a = first + second | 0;
    }
    [a, b, c, d, e, f, g, x].forEach((word, i) => {
      h[i] = h[i] + word;
    });
  };
  return {
    update(chunk) {
      total += chunk.length;
      let at = 0;
      if (filled > 0) {
        const take = Math.min(64 - filled, chunk.length);
        tail.set(chunk.subarray(0, take), filled);
        filled += take;
        at = take;
        if (filled < 64)
          return;
        compress(tail, 0);
        filled = 0;
      }
      for (;at + 64 <= chunk.length; at += 64)
        compress(chunk, at);
      tail.set(chunk.subarray(at), 0);
      filled = chunk.length - at;
    },
    digest() {
      const bits = total * 8;
      tail[filled++] = 128;
      if (filled > 56) {
        tail.fill(0, filled);
        compress(tail, 0);
        filled = 0;
      }
      tail.fill(0, filled, 56);
      const view = new DataView(tail.buffer);
      view.setUint32(56, Math.floor(bits / 4294967296));
      view.setUint32(60, bits % 4294967296);
      compress(tail, 0);
      return Array.from(h, (word) => word.toString(16).padStart(8, "0")).join("");
    }
  };
}
const DOCUMENTS = ["/index.html", "/404.html"];
const ANY = { ignoreVary: true };
const address = file => file.split("/").map(encodeURIComponent).join("/");
const named = url => { try { return decodeURIComponent(url.pathname); } catch { return url.pathname; } };
const indexed = file => file !== "/" && file.endsWith("/") && DIGESTS.has(file + "index.html") ? file + "index.html" : file;
const hex = bytes => Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, "0")).join("");
const current = async (file, response) => DOCUMENTS.includes(file)
  ? (await response.clone().text()).includes(MARK)
  : hex(await crypto.subtle.digest("SHA-256", await response.clone().arrayBuffer())) === DIGESTS.get(file);
const keep = (cache, file, response) => cache.put(address(file), response.clone()).catch(() => undefined);
const handoffWaiters = new Map();
const failedHandoffs = new Set();
function settleHandoff(file) { const waiter = handoffWaiters.get(file); if (waiter) { clearTimeout(waiter.timer); handoffWaiters.delete(file); waiter.resolve(); } }
async function handoffOrFetch(policy) {
  if (await (await caches.open(CACHE)).match(address(policy.asset), ANY)) return;
  if (failedHandoffs.has(policy.asset)) return obtain(policy.asset, address(policy.asset), "force-cache");
  let waiter = handoffWaiters.get(policy.asset);
  if (!waiter) {
    let resolve;
    const promise = new Promise(done => { resolve = done; });
    waiter = { promise, resolve, timer: setTimeout(() => settleHandoff(policy.asset), 30000) };
    handoffWaiters.set(policy.asset, waiter);
  }
  if (failedHandoffs.has(policy.asset) || await (await caches.open(CACHE)).match(address(policy.asset), ANY)) settleHandoff(policy.asset);
  await waiter.promise;
  if (!await (await caches.open(CACHE)).match(address(policy.asset), ANY)) await obtain(policy.asset, address(policy.asset), "force-cache");
}
async function acceptHandoff(event) {
  if (event.source?.type !== "window" || typeof event.source.url !== "string") return;
  let url;
  try { url = new URL(event.source.url); } catch { return; }
  if (url.origin !== self.location.origin) return;
  const policy = HANDOFFS.get(indexed(named(url)));
  if (!policy) return;
  const bytes = event.data.bytes;
  let accepted = false;
  if (event.data.type === "semio:asset" && bytes instanceof ArrayBuffer && bytes.byteLength === policy.bytes) {
    const response = new Response(bytes, { headers: { "Content-Type": "application/wasm" } });
    if (await current(policy.asset, response)) { await keep(await caches.open(CACHE), policy.asset, response); accepted = true; }
  }
  if (accepted) failedHandoffs.delete(policy.asset); else failedHandoffs.add(policy.asset);
  settleHandoff(policy.asset);
}
function verified(file, response, finish) {
  const hash = incrementalSha256V1(), chunks = [];
  const timer = setTimeout(finish, 300000);
  const done = () => { clearTimeout(timer); finish(); };
  const body = response.body.pipeThrough(new TransformStream({
    transform(chunk, controller) { hash.update(chunk); chunks.push(chunk); controller.enqueue(chunk); },
    flush() {
      if (hash.digest() !== DIGESTS.get(file)) { done(); throw new TypeError("Superseded by a newer publication"); }
      caches.open(CACHE).then(cache => keep(cache, file, new Response(new Blob(chunks), response))).finally(done);
    },
    cancel: done,
  }));
  return new Response(body, response);
}
async function obtain(file, href, policy, wait) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(address(file), ANY);
  if (hit) return hit;
  const older = await caches.match(address(file), ANY);
  if (older && await current(file, older)) { await keep(cache, file, older); return older; }
  if (wait && LARGE.has(file)) {
    const response = await fetch(href);
    if (response.status !== 200 || !response.body) return response;
    let finish;
    wait(new Promise(resolve => { finish = resolve; }));
    return verified(file, response, finish);
  }
  for (const [target, mode] of [[href, policy], [address(file) + "?v=" + DIGESTS.get(file).slice(0, 16), "reload"]]) {
    const response = await fetch(target, { cache: mode });
    if (response.status !== 200) return response;
    if (await current(file, response)) { await keep(cache, file, response); return response; }
  }
  return new Response(null, { status: 409, statusText: "Superseded by a newer publication" });
}
async function probe(request, file) {
  const hit = await (await caches.open(CACHE)).match(address(file), ANY);
  if (hit) return new Response(null, hit);
  try { return await fetch(request); } catch { return new Response(null); }
}
async function recall(file, queries, path = file) {
  const cache = await caches.open(CACHE);
  if (await cache.match(address(file), ANY)) return;
  for (const query of queries) {
    const response = await fetch(address(path) + query, { cache: "only-if-cached", mode: "same-origin" }).catch(() => undefined);
    if (response?.status === 200 && await current(file, response)) return keep(cache, file, response);
  }
}
async function collect(urls, documentUrl) {
  if (documentUrl && SUPPLEMENTAL_ENTRIES.size) {
    const url = new URL(documentUrl);
    if (url.origin !== self.location.origin) return;
    const file = indexed(named(url));
    const entry = SUPPLEMENTAL_ENTRIES.get(file) ?? (!DIGESTS.has(file) || DOCUMENTS.includes(file) ? SHELL : []);
    const policy = HANDOFFS.get(file);
    await Promise.allSettled([...entry.filter(asset => asset !== policy?.asset).map(asset => obtain(asset, asset === file ? url.href : address(asset), "force-cache")), ...(policy ? [handoffOrFetch(policy)] : [])]);
    return;
  }
  for (const href of urls) {
    const url = new URL(href);
    const path = named(url), file = indexed(path);
    if (url.origin !== self.location.origin || !DIGESTS.has(file)) continue;
    await recall(file, [url.search], path);
  }
  if (urls.length) return;
  for (const file of DIGESTS.keys()) await recall(file, ["?v=" + VERSION, ...(CORE_QUERIES.get(file) ?? []), ""]);
}
let collected = Promise.resolve();
let asked;
async function page(request, file) {
  const cache = await caches.open(CACHE);
  const held = await cache.match("/index.html", ANY);
  let response;
  try { response = await fetch(request.url, { cache: "no-cache" }); } catch (error) { if (held) return held; throw error; }
  if ((await response.clone().text()).includes(MARK)) {
    if (response.ok && (file === "/" || file === "/index.html")) await keep(cache, "/index.html", response);
    return response;
  }
  if (!held) return response;
  const next = self.registration.waiting;
  if (next && next !== asked && (await self.clients.matchAll({ type: "window" })).length <= 1) {
    asked = next;
    next.postMessage("semio:activate");
    return new Response("", { headers: { "Content-Type": "text/html", Refresh: "1" } });
  }
  return held;
}
async function entry(request, file) {
  const next = self.registration.waiting;
  if (next && next !== asked && (await self.clients.matchAll({ type: "window" })).length <= 1) {
    try {
      const response = await fetch(request.url, { cache: "no-cache" });
      if (response.ok && self.registration.waiting === next && next !== asked) {
        asked = next;
        next.postMessage("semio:activate");
        return new Response("", { headers: { "Content-Type": "text/html", Refresh: "1" } });
      }
    } catch {}
  }
  return obtain(file, request.url, "no-cache");
}
self.addEventListener("install", event => {
  if (!SUPPLEMENTAL_ENTRIES.size) event.waitUntil(Promise.allSettled(SHELL.map(file => obtain(file, address(file), "no-cache"))));
});
self.addEventListener("activate", event => event.waitUntil((async () => {
  if (!self.registration.installing && !self.registration.waiting) for (const key of await caches.keys()) if (key.startsWith("semio-site-") && key !== CACHE) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener("message", event => {
  if (event.data === "semio:activate") return void self.skipWaiting();
  if (event.data?.type === "semio:asset" || event.data?.type === "semio:asset-failed") return event.waitUntil(acceptHandoff(event));
  if (event.data?.type === "semio:loaded") event.waitUntil(collected = collected.then(() => collect(event.data.urls, event.data.documentUrl)).catch(() => undefined));
});
self.addEventListener("fetch", event => {
  const request = event.request, url = new URL(request.url);
  if ((request.method !== "GET" && request.method !== "HEAD") || url.origin !== self.location.origin) return;
  const path = named(url);
  const directory = path.endsWith("/") ? path : path + "/";
  const index = directory + "index.html";
  const nested = path !== "/" && request.mode === "navigate" && !DIGESTS.has(path) && DIGESTS.has(index);
  if (nested && directory !== path) {
    url.pathname += "/";
    return event.respondWith(Promise.resolve(Response.redirect(url.href, 308)));
  }
  const file = request.mode === "navigate" ? indexed(path) : path;
  if (request.mode === "navigate" && (file === "/" || file === "/index.html" || !DIGESTS.has(file))) return event.respondWith(page(request, file));
  if (request.mode === "navigate" && file.endsWith("/index.html")) return event.respondWith(entry(request, file));
  if (!DIGESTS.has(file)) return;
  const whole = request.method === "GET" && !request.headers?.get("range");
  event.respondWith(request.method === "HEAD" ? probe(request, file) : obtain(file, url.pathname + url.search, "no-cache", whole ? event.waitUntil.bind(event) : undefined));
});
