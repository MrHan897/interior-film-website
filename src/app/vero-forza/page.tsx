export default function VeroForzaPage() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-white dark:bg-background-dark group/design-root overflow-x-hidden" style={{fontFamily: 'Inter, "Noto Sans KR", sans-serif'}}>
      <div className="layout-container flex h-full grow flex-col">
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-gray-200 dark:border-b-gray-800 px-4 sm:px-10 py-3 sticky top-0 bg-white dark:bg-background-dark z-50">
          <div className="flex items-center gap-4 text-black dark:text-white">
            <div className="size-4 text-primary">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor"></path>
              </svg>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">VERO Forza</h2>
          </div>
          <div className="hidden md:flex flex-1 justify-end gap-8">
            <div className="flex items-center gap-9">
              <a className="text-black dark:text-white text-sm font-medium leading-normal" href="#">디자인</a>
              <a className="text-primary dark:text-primary text-sm font-bold leading-normal" href="#">제작 가이드</a>
              <a className="text-black dark:text-white text-sm font-medium leading-normal" href="#">브랜드 소개</a>
              <a className="text-black dark:text-white text-sm font-medium leading-normal" href="#">문의하기</a>
            </div>
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]">
              <span className="truncate">내 주문 시작하기</span>
            </button>
          </div>
          <button className="md:hidden text-black dark:text-white">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </header>
        <main className="flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1 px-4 sm:px-0">
            <section className="py-12 md:py-20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="flex flex-col items-start text-left">
                  <h1 className="text-4xl md:text-5xl font-extrabold text-[#111111] dark:text-white tracking-tighter">Don't Imagine, <br/>See it in 3D</h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-4 text-lg">Request a free custom uniform design and experience your team's new look with our cutting-edge 3D simulation.</p>
                  <button className="mt-8 px-6 py-3 bg-[#0a2e57] text-white font-bold rounded-lg hover:bg-[#082444] transition-colors">Request Free Design</button>
                </div>
                <div className="flex items-center justify-center">
                  <div className="bg-cover bg-center flex flex-col justify-end overflow-hidden bg-[#f8f6f6] dark:bg-background-dark rounded-xl w-full aspect-[4/5] shadow-lg" data-alt="A clean 3D render of a custom soccer jersey on a white studio background." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCtAflJHO4NKIQ4jCt8EKA1AOZUVaiq7DuKyizRPYWjOiGMXqeCKJGrB5f1glInHFkXu5pAFw6IiJ8OGu-W58ErE6QCoOyszN2ly3FaUNTzjKHOY3NXf-sWzJvZCAZdnnYoxkdpJ0s-k18I-WMg9Zkna9KUzMwwikG9a-kXT-a0p8Wkwdrb-rs87h939VUdAUJ5ieJTz5U_ev9QeVxWogr0_lE0gq9N4bHswbPl3vQijp7hJNvl64GbMNcWBPGEKbYYwZlCR_Acpyo")'}}>
                  </div>
                </div>
              </div>
            </section>
            <div className="w-full border-t border-gray-200 dark:border-gray-800 my-8"></div>
            <section className="py-12">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-[#111111] dark:text-white">프로세스 로드맵</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">아이디어부터 현실까지, 단계별로 안내합니다.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl p-6 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-lg">1</div>
                    <span className="material-symbols-outlined text-3xl text-gray-800 dark:text-gray-200" style={{fontWeight: 200}}>checkroom</span>
                  </div>
                  <div className="mt-auto">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">제품 선택</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">기본 키트 선택</p>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl p-6 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-lg">2</div>
                    <span className="material-symbols-outlined text-3xl text-gray-800 dark:text-gray-200" style={{fontWeight: 200}}>chat_bubble</span>
                  </div>
                  <div className="mt-auto">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">문의</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">카카오톡 또는 견적 문의</p>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl p-6 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-lg">3</div>
                    <span className="material-symbols-outlined text-3xl text-gray-800 dark:text-gray-200" style={{fontWeight: 200}}>view_in_ar</span>
                  </div>
                  <div className="mt-auto">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">3D 요청</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">무료 3D 시안 요청</p>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl p-6 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-lg">4</div>
                    <span className="material-symbols-outlined text-3xl text-gray-800 dark:text-gray-200" style={{fontWeight: 200}}>tune</span>
                  </div>
                  <div className="mt-auto">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">디자인 조정</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">디테일 및 색상 조정</p>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl p-6 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-lg">5</div>
                    <span className="material-symbols-outlined text-3xl text-gray-800 dark:text-gray-200" style={{fontWeight: 200}}>check_circle</span>
                  </div>
                  <div className="mt-auto">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">확인</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">디자인 확정</p>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl p-6 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-lg">6</div>
                    <span className="material-symbols-outlined text-3xl text-gray-800 dark:text-gray-200" style={{fontWeight: 200}}>credit_card</span>
                  </div>
                  <div className="mt-auto">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">결제</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">간편 결제 과정</p>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl p-6 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-lg">7</div>
                    <span className="material-symbols-outlined text-3xl text-gray-800 dark:text-gray-200" style={{fontWeight: 200}}>factory</span>
                  </div>
                  <div className="mt-auto">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">생산</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">생산 (Made in Korea)</p>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl p-6 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-lg">8</div>
                    <span className="material-symbols-outlined text-3xl text-gray-800 dark:text-gray-200" style={{fontWeight: 200}}>local_shipping</span>
                  </div>
                  <div className="mt-auto">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">배송</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">빠른 배송</p>
                  </div>
                </div>
              </div>
            </section>
            <div className="w-full border-t border-gray-200 dark:border-gray-800 my-8"></div>
            <section className="py-12">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-[#111111] dark:text-white">Our Designs</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden aspect-[4/5]"><img alt="Custom soccer jersey design 1" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClMin7n0dj2P3ZA7aulE3YmvhGek5KX8qKukpw54Dl5feVuPyZaJROds07uPt7OJ7PeRpApxFHSafjDgIJDoEuVtNJM9TnzduWGllDPDcUNaImD224kdRxVoD3BTscNSMjC2HpoCjEl_qPCcXWOFAcx6N-jXKjLWEWAMC-cTglHhqkpEDE-QE7WiPknoeK7529cwjnYMADwwPexhDn2QzDxKbl5_cwOkyEdMm5AnACAMorPY2rpQRg-FSZf54xlpj1mzutSycYm_Q" /></div>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden aspect-[4/5]"><img alt="Custom soccer jersey design 2" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7TTmt9pOONBQ2nwB0cPACSwAPFz__l_rpcjNEKDVpLjcZrPF9S1NwS7RPJYe4QjWEv1jAMdCh_S_jcM4Fym1TxkgcVBeBoy7Kh7bcUPiYbxfI0kiYz9fKeHy00uOa7HkbYF2GbhzQvqt8_Em7pFvUYerX52khRkhwX4nCODLOPm8RAyLeh616IvntPe6VC3hotCLtwOWVIfrobDInxXv8cbBl-T5pUuh_WkbU4WdX6K50akJiXQLjsiloENmK5gF5FU1FOHcfQUU" /></div>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden aspect-[4/5]"><img alt="Custom soccer jersey design 3" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEd_6VCL_6yl32Lt8UDgnKn6rP5bmZREvsDCQblYMWGUPUcEv-DGcTKGH1cAsifY0taYJxkEshMAheiGM2YSSJVm5aMc0No4S9TufScgUuzb7cPOowe_h2MOuStC7om3m6rHYeHNDtyF97rS6ZCtOeb5SpWC7dxEJBGhoF6hfJ7w1Ne-jmHQZ9DVEYWtm5sBmUqyNpm_Jra45w33y5qh2DYeaDSThYAGuWLcdgd4FNcVpZSYb12dNSSonz-LS3bOJVmTX03jkMIAY" /></div>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden aspect-[4/5]"><img alt="Custom soccer jersey design 4" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaRU4h5THQy4tilAnPngc5vJg9_EHFYtfma1hDcP8VnFkHHhQ0vPBsZYLSoCSaClY1ZGYEjA1im2RkGZpM8h9afAYTBPG7wqqOIpNwDJ5ZkSKYkSMcdkZWug8wLpGoumvo8FsrULA-PklHIFRz5cBHODsAvDH0QKbxXIDNIDR2cmdVQbW6DFgNSCNdFnftQoxC5LHlFz8-hWxwcq00ncmE00sou6S8_Ki6s1a5CL4M0M4ehFz1eOP5OCmBzdsp5pC0A9_asmL2vxA" /></div>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden aspect-[4/5]"><img alt="Custom soccer jersey design 5" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCt1lp41tYKXlEfQp1zaiFsKr2-wV7cpeIVl8RDUO2LmCKr_rEUMlYHbzKkN5_c28MZm4fV_cUYB2ztxPSJBbOeql5Mrj7mUj0cTphtcnZYSm33myKVrdKds2LYAlJEVELtHUphHp3fzui0Ge3y0mLNVO0lhO7aX3TO1g09usohRr7PPDaCge4r3LzgOtiRY_naJVrcobO3J2CglNVCKRIJe4oDEri26u3sDNU1lJmpEOaB44b_4onof4gsCX3YF04pHLWpdm4QQoQ" /></div>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden aspect-[4/5]"><img alt="Custom soccer jersey design 6" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgoUoZABTN_0JBfF6JcdzlTNvGauzgcPCfNGQ1SiIq5sYy9GVK-DWLgmgqpr1dHd-tHByjwQ44wU7bd38HQzPI3ORrMQ3MOiCkJwaYdtTNH5STw8yYYXxq3-LSsU6y_NHFlp4lCSkU9KWTNuY0-eZlqHOHxKvVNXvZJOXx7wr3TUmSZ7CkWkrBKsQOf-GHfPfeCJi-I20Az9l-lQI1n3wpIxBWBh7PFSQxuyPwJmIa00XfMqoDgOfS6sGiDWuXrYcnKn49dDdbEsU" /></div>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden aspect-[4/5]"><img alt="Custom soccer jersey design 7" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnH0euUDD3qg4l2VCjHYuqj8bur0D1VYPcdpwyRBDe6v5AWmy6UoNzGBNKi495w0PZ33RQh6Wx000wbvz89MnzlKlEQ_Sq7q2WxC10x3RAfNeWAhdBZcockUJ9wNrWI_Y6DeKpfgVJmRPfxKRHyyMnUmWPdEusBSSUrupEeUM4ec5CyTWlx2DLfoEke59aVnaUmU7LkdcAqPKqx8EnPSS7-aVUGyGbkx9Yed8hr4MCzc_8frUEu_xk1tKhTPFZnVfxRbh3vD7UUHo" /></div>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden aspect-[4/5]"><img alt="Custom soccer jersey design 8" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9FGzchAVepqV5urok0jNIn5E5SmJZzLPiwQVan1N8W65rjR905ncKMVGNB_vNCOpOVvMXUgegbDI2V4W7X13wwcpyYcyk5IH9jizhZmtmbdVS5TDCt7dWU5DqEqo1cAh3uzeF8wGSOyc_TAMsh-oUE67uJ-bmRadGyZoJyXNv4Cpf52D9Za5TNPQPoK_3bhWu-8PBHczSgt6n-_kNj16JJayCbHutFuzER5HBsFSDcg_rkL10SH0G7unxdDZ9ISjpLlvyM6Ezf3U" /></div>
              </div>
            </section>
            <div className="w-full border-t border-gray-200 dark:border-gray-800 my-8"></div>
            <section className="py-12">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold tracking-tight text-[#111111] dark:text-white">Uncompromising Quality</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-gray-200 dark:border-gray-700 mb-4 shadow-lg">
                    <img alt="Close-up of premium, breathable fabric" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtRv_jE_SF2ciJT3hX2FMdQL2qCg51zwsK_dGFERYC2w0021fVlufcq13pg1l7X_ljGeIZLwhL_wzVX3Piylq5f-NsR1ryVH4VkoxDmJWN73R58p-YEYTmaUFfMxdTe3jzIx1d60I2DapP53FG_8xEpNSCoZy8l5mf2zpV4Ckrn_NBRk7oPNLBp6j_yqXOIMSm-wuWh_uva39lZqy_6b5n2Q__VIomRQyT1sXdPX0xJqW7Ky5h0N1IapIZIELakoOoSMHAzxVnpss" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Premium Fabric</h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">통기성 있고 내구성 있는 소재</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-gray-200 dark:border-gray-700 mb-4 shadow-lg">
                    <img alt="Close-up of reinforced stitching on a jersey" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArGRa5fkIVDQFFYBWSqxxKkPNcz9cgEtta4XlGVKX7CZYG9HxQkeugVPnMkwjGeyUUr1HhXO0SKSAiWVOCI2rOSdiN2W-WM8euukjkqJEorOUuHBp3CYhXgnXaECgoco7XxeNCjORJdRDDIw7KfN4t7KFB4_08CmGP1RlCrMh_X6p5Ht8USrkWQi3V8Fp5wkq_WSI8mLt1UFHk5AIa7nVmZXx7NuJe8BKAsd0qDcuQuoE76Zb3V2hEZcpS17SvLYTuujBfVL48Iz8" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Reinforced Stitching</h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">거친 경기에 견딜 수 있도록 제작</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-gray-200 dark:border-gray-700 mb-4 shadow-lg">
                    <img alt="Close-up of vivid, high-definition color printing" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFz4QKBfKE--tEezCkfwsLuAkdInnyMrJ_HA_5gXx752K5S76oUxSPses4zahcPqAVtd6TSix9izsGttl2gDcgG94wkIYjO-DS0PYVI7-wWwM3VcgtALwArmJUNQwjqqttFBFRH2KTtfekfa1y0HN7ZJkWyrw465ynaLlPkX1j9Ozsq2lG6Y3UZFQDdpbipHZReNC9RMEBJntkqMhBqB2ksSmbFtRk537P0OIBu3vO26x4mo_X665PX-fbSijbl6o_c2WXPL7xs1k" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Vivid Colors</h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">절대 바래지 않는 고화질 인쇄</p>
                </div>
              </div>
            </section>
            <div className="w-full border-t border-gray-200 dark:border-gray-800 my-8"></div>
            <section className="py-12">
              <h2 className="text-[#111111] dark:text-white text-3xl font-bold tracking-tight text-center px-4 pb-8 pt-5">왜 우리를 선택해야 하는가</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
                <div className="relative flex flex-col items-center text-center gap-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-background-dark p-6 shadow-md transition-shadow hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-600">
                  <div className="absolute -top-3 -left-3 size-6 bg-primary rounded-full opacity-20"></div>
                  <div className="absolute -bottom-3 -right-3 size-6 bg-primary rounded-full opacity-20"></div>
                  <h3 className="text-[#111111] dark:text-white text-lg font-bold leading-tight">고정 가격 (38,000 KRW)</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">유니폼 당 38,000 KRW. 숨겨진 비용 없음.</p>
                </div>
                <div className="relative flex flex-col items-center text-center gap-2 rounded-lg border-2 border-primary/50 dark:border-primary/70 bg-white dark:bg-background-dark p-6 shadow-lg shadow-primary/10 transition-shadow hover:shadow-xl hover:shadow-primary/20 bg-gradient-to-br from-white to-primary/5 dark:from-background-dark dark:to-primary/10">
                  <h3 className="text-primary dark:text-primary text-xl font-bold leading-tight">평생 재주문</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">새로운 선수를 위한 추가 유니폼? 언제든지 주문 가능.</p>
                </div>
                <div className="relative flex flex-col items-center text-center gap-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-background-dark p-6 shadow-md transition-shadow hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-600">
                  <div className="absolute -top-3 -right-3 size-5 bg-primary rounded-sm opacity-20 rotate-45"></div>
                  <div className="absolute -bottom-3 -left-3 size-5 bg-primary rounded-sm opacity-20 rotate-45"></div>
                  <h3 className="text-[#111111] dark:text-white text-lg font-bold leading-tight">0% 불량률</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">프로 레벨 장비를 위한 세심한 품질 관리.</p>
                </div>
              </div>
            </section>
            <div className="w-full border-t border-gray-200 dark:border-gray-800 my-8"></div>
            <section className="py-12 px-4">
              <h2 className="text-[#111111] dark:text-white text-3xl font-bold tracking-tight text-center px-4 pb-8 pt-5">자주 묻는 질문</h2>
              <div className="flex flex-col gap-2 max-w-3xl mx-auto">
                <details className="group rounded-lg bg-gray-50 dark:bg-gray-900/50 p-4 [&_summary::-webkit-details-marker]:hidden border border-gray-200 dark:border-gray-800" open>
                  <summary className="flex cursor-pointer items-center justify-between gap-1.5">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">최소 주문 수량은 얼마인가요?</h3>
                    <span className="material-symbols-outlined text-gray-500 dark:text-gray-400 transition group-open:rotate-180">expand_more</span>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">최소 주문 수량은 10개입니다. 재주문 시 1개부터 주문 가능합니다.</p>
                </details>
                <details className="group rounded-lg bg-gray-50 dark:bg-gray-900/50 p-4 [&_summary::-webkit-details-marker]:hidden border border-gray-200 dark:border-gray-800">
                  <summary className="flex cursor-pointer items-center justify-between gap-1.5">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">제작 및 배송은 얼마나 걸리나요?</h3>
                    <span className="material-symbols-outlined text-gray-500 dark:text-gray-400 transition group-open:rotate-180">expand_more</span>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">3D 디자인이 확정된 후, 제작은 보통 2-3주가 소요됩니다. 국내 배송은 보통 1-2 영업일이 걸립니다. 해외 배송 시간은 다를 수 있습니다.</p>
                </details>
                <details className="group rounded-lg bg-gray-50 dark:bg-gray-900/50 p-4 [&_summary::-webkit-details-marker]:hidden border border-gray-200 dark:border-gray-800">
                  <summary className="flex cursor-pointer items-center justify-between gap-1.5">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">전체 주문 전 실제 샘플을 받을 수 있나요?</h3>
                    <span className="material-symbols-outlined text-gray-500 dark:text-gray-400 transition group-open:rotate-180">expand_more</span>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">네, 소정의 비용으로 실제 샘플을 제공해 드리며, 이 비용은 전체 팀 주문 시 환급됩니다. 이를 통해 재질, 핏, 프린트 색상을 확인하실 수 있습니다.</p>
                </details>
              </div>
            </section>
          </div>
        </main>
      </div>
      <div className="sticky bottom-0 z-40 w-full bg-white/80 dark:bg-background-dark/80 backdrop-blur-sm border-t border-gray-200 dark:border-gray-800 p-4 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] dark:shadow-[0_-2px_10px_rgba(0,0,0,0.2)]">
        <div className="max-w-[960px] mx-auto flex items-center justify-center sm:justify-end">
          <a className="flex w-full sm:w-auto min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-wide shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all active:scale-95" href="/order-form">
            <span className="truncate">지금 팀 주문 시작하기</span>
          </a>
        </div>
      </div>
    </div>
  );
}
