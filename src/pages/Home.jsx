import Carousel from "react-bootstrap/Carousel";

function Home() {
  return (
    <div>
      {/* Hero Slider with left-to-right sliding */}
      <Carousel data-bs-ride="carousel" interval={3000}>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/506821232_1317405416814907_4139091494733107297_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGvNUdOcNlSTY_HMG_yeJAOy2T9SjYy7CDLZP1KNjLsIFj6jo2299DSxoVZ3aFv8qRw_gwaPlJ_LxBpF_uV_w6T&_nc_ohc=P2x52TNhrlwQ7kNvwHwox6v&_nc_oc=AdkEQa66O84ApCV49KvzMjnBIK9yNlrAO9HcnEKk1b6HvOKxnXIcta3ntCq4Zm1lmYo&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=NbG66i3MWQtza88us38Ofg&oh=00_AfZsA9rpJc9-Yas6b9huQmyBYa7uMS69ov5pussPjRUmZg&oe=68E181E7"
            alt="Hero 1"
            style={{ height: "600px", objectFit: "cover", borderRadius: "8px" }}
          />
          <Carousel.Caption style={{ background: "none", padding: 0 }}>
            <h1
              className="display-3 fw-bold"
              style={{ fontFamily: "Roboto", color: "#F3F4F6" }}
            >
              Welcome to Reliance Academy
            </h1>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/540893527_1383185603570221_4907792718661483653_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeFjwo2UbAiKhc7PvulWOWCWiaKG-aj2ucKJoob5qPa5whJjuU7hHjvKul6XZVuZpRvUaMH1YJ1ERrsyMzclPt1h&_nc_ohc=6GUSHFlVIq0Q7kNvwEmJ29r&_nc_oc=AdnIWeVsaC3TqRoUTV9IBhCN5VabiwAib3HWxwqreJZyyexfKlVgq9BRg9D4FoYEzvE&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=aikGZvwsyW6ajq-3eAyMyw&oh=00_AfY2Fe4N3SmZog_5c44vT5AjsQOFmu6hS5JyGzbna3IyTQ&oe=68E185DA"
            alt="Hero 2"
            style={{ height: "600px", objectFit: "cover", borderRadius: "8px" }}
          />
          <Carousel.Caption style={{ background: "none", padding: 0 }}>
            <h1
              className="display-4"
              style={{ fontFamily: "Montserrat", color: "#4B5EAA" }}
            >
              Explore the Serene Reliance Ecosystem
            </h1>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/540004804_1383185860236862_4147323099589420735_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeESCGFdJQZAgcCelN6FXUAnqlsm1iJuur6qWybWIm66vj-_WUETi5CW4-k7zNSSCSA_bU0oY9g2uy8m3GOFDAGC&_nc_ohc=DY4uEjdpkWUQ7kNvwHmqon2&_nc_oc=AdmH46Jh9e9NkUpm_Vf8eANVGQwqVoxVseZHT3XOXCxyKktuP0i89g3n5k63pnGR1JU&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=lCaueIrXc4Rjstw5T38V9g&oh=00_AfbmJUV0cfD-ZacZswhFYVqTXioGs4i55Y2uwXo4HjKvjA&oe=68E19EA1"
            alt="Hero 3"
            style={{ height: "600px", objectFit: "cover", borderRadius: "8px" }}
          />
          <Carousel.Caption style={{ background: "none", padding: 0 }}>
            <h1
              className="display-3 fw-bold"
              style={{ fontFamily: "Roboto", color: "#F3F4F6" }}
            >
              Participate in Fun, Child-Engaging Activities
            </h1>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      {/* Mission Section */}
      <div className="container my-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <img
              src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/434028858_979095870645865_3672526506012853280_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEYMXPtn8hYSpw-bSzvSXYuEWfS_veIwmcRZ9L-94jCZ53x8AR9ZEH8b3ACOr0xAOgUhFiAlb171uNozCdM0V9D&_nc_ohc=nEfcjk9fga4Q7kNvwEd357m&_nc_oc=AdmYaldNmpkw__9ED_F12-kh1O6qeoltDu7wzGY0LSvFpHlCujE3u3D1rObgGVWfM8c&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=gH1i-pueNpd4LRe3ZKLp1Q&oh=00_AfY9ccaHFr8eJd_Th7HYwkYduuf9Us8V2EkicNKaiiDudA&oe=68E18FC0"
              alt="Logo"
              width="200"
            />
            <h2 className="fw-bold">Welcome to Reliance Academy</h2>
            <h3>Labor Omnia Vincit</h3>
            <p className="bold-italic">
              Our mission is to provide a nurturing environment where young
              minds flourish through play-based learning, fostering creativity,
              curiosity, and a love for education in Kitengela.
            </p>
          </div>
          <div className="col-md-6">
            <img
              src="https://lh3.googleusercontent.com/gps-cs-s/AC9h4noo3Q8PjXR91GSpIfqdvyA91zr6iI0AbfYGCgcO_fUmZj5Gq-Uiv4kvnWarIba61ENIlUA2WijwCOjBEIzrLtZ-btvofawUQ5dB4ivJSFN-vnDiI1Q3ibCDIAGaV2TLvJvGzKQ=s1360-w1360-h1020-rw"
              alt="School"
              className="img-fluid rounded"
              style={{ maxHeight: "300px", objectFit: "cover" }}
            />
          </div>
        </div>
      </div>

      {/* Sneak Peek Carousel - Single centered square image */}
      <div className="container my-5">
        <h2 className="text-center fw-bold">
          A Sneak Peek Into Our Clubs and Activities
        </h2>
        <p className="text-center">
          Engage your child in exciting clubs like music, swimming, art, and
          soccer. These activities build skills, confidence, and lifelong
          friendships in a fun, supportive setting.
        </p>
        <Carousel
          variant="dark"
          wrap={true}
          className="sneak-peek-carousel"
          data-bs-ride="carousel"
          interval={3000}
        >
          <Carousel.Item>
            <div>
              <img
                src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/540955382_1383185973570184_2440450515661722825_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeEGbMXpVAN8PeUv5utvF670egbnLbk9OUl6BuctuT05SfYo6ErbU9qlKLwXJhtu0KgF_KR6SRM_jeeE5p93k7WK&_nc_ohc=_ZgYHCCb0OYQ7kNvwGTh_XG&_nc_oc=Adn0QvvWHpJSJZc1lF3tZCpz_SodXBo2Jw-ZkM0xd_0lbp7Cmz53y1v3w4pSGHC8yls&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=tPOKdolKsb3ad8bOsOe6BQ&oh=00_AfYFRaK3eD1ZEsw4SsmxJlsoUFz7msUT9d88aeecsWrbdw&oe=68E173D7"
                alt="Activity 1"
                className="img-fluid"
              />
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div>
              <img
                src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/540994913_1383185923570189_6370522732359788974_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeHJQIFYEFCLFMzj7M-hmQgb6s5658c0dHvqznrnxzR0e_RkW34cvadqMBl-A8IIv4nSWlQo-aB49SYOfzvUiLpQ&_nc_ohc=TCXUHQYxA9QQ7kNvwGgdHFO&_nc_oc=Adm_U7AhQpvSvT11A0kRwKJDn4VaWCzlmQnco207ZiC02KNXcgIR7UZ2MjguUSIQCXs&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=lQuggNrTlv4Nks6m83e_Hg&oh=00_AfboV5zCc-SevMHq3KwUAHZpMxXZGv9vd9Y73u4V8Ic9qA&oe=68E1A129"
                alt="Activity 2"
                className="img-fluid"
              />
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div>
              <img
                src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/541489664_1383185813570200_3453503371174294807_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeG6Dj7HWnnPcOv2w7VQmTYnqKO2j_kiZJSoo7aP-SJklPF7jpMX3cqZGu-OAO9C452hNVlOdl_k2iwsXDqKDMEZ&_nc_ohc=x8ghvHnpZokQ7kNvwFBdKgE&_nc_oc=Adk1RdO8ZAfeCKhrlHfB2-zFWLd8yJTonRgVNX0LXOkVVzqEcQH1QlI1doPbNkOE3gU&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=y9MuqLrx0xw04yXTyBXy5w&oh=00_AfapFzJgWldS_BrDPObppxNXoQppZRq_qWmLZOnH84Szwg&oe=68E179F6"
                alt="Activity 3"
                className="img-fluid"
              />
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div>
              <img
                src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/541627804_1383185803570201_6518446490197349482_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeG4jn95epH5zFSotVTAoodO0B3ZcipZgyrQHdlyKlmDKrwtY__6yZ3R1s0WvXVpdseONQF0O97dC8XQ1HpO_b-_&_nc_ohc=UkhH_URyIE4Q7kNvwEhqeHX&_nc_oc=AdnhzmsgebExCPRc31GzKTEjrsvwrxAcbA-sMXD2XWyKlbagcoOXK2gk0VW_w_uCmgs&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=GZSqzQPRS-itsEKSzMMgjw&oh=00_AfatAKjd1AHBZdQe3TeMKk5j0KoOEe5Udw9VSdWh_jJmQQ&oe=68E16F9E"
                alt="Activity 4"
                className="img-fluid"
              />
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div>
              <img
                src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/541855173_1383185773570204_4448863059578450210_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeG2BdB-RMUcFObYBNSTpzuHjrdTx9xhhrOOt1PH3GGGs603fvG_u3Vr02befR-bsGAd3UbCPI8yHLYjDqYaLi8D&_nc_ohc=-UeBUXKFpAwQ7kNvwHBFU3m&_nc_oc=AdmB97r_KmPUxFK7NGUiz1YkSnY1BrVchYNoA6_GHDlkupzSsEaQmOICXtjeYz4m3m8&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=897FZ3LVVD5Le_Thgu9WIg&oh=00_AfacMMYKH2xUScob5X5uTxZ7avJiDV75M6e3oqEhA2s8ZA&oe=68E19519"
                alt="Activity 5"
                className="img-fluid"
              />
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div>
              <img
                src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/541151634_1383185750236873_7419262994890047722_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeHkpvztd_8dpI9Ta6OMilhq3xZ1Nn2h97vfFnU2faH3u1jE3oyP4ofgRIKzmTrdmMFVihetXMPx3X_FOHYefh9y&_nc_ohc=jmU611PQ-hUQ7kNvwHSsHfR&_nc_oc=Adk4CT1hKof2_V5uW-4UOevaioeZARTlOJ-XK6Vsy-KHHKjWp39scQbkeMhWG4Qmb84&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=FgZhzNd9UnA0BZ2JN6feDA&oh=00_AfZ0TxGRlofP3_oeQ0AVomT_i3dV1LsRBauvw7Mc534Jfg&oe=68E199C3"
                alt="Activity 6"
                className="img-fluid"
              />
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div>
              <img
                src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/542089237_1383185723570209_3711847015112418141_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGfiaqeSojQdY8GZ0GjxEMQVnL5Zvcn4RBWcvlm9yfhENWYRvwrhIvRzdWulUCY2Nb7BCZfNCTQq-2QIDUcakMf&_nc_ohc=D6Kr_TbT0QgQ7kNvwETFcKC&_nc_oc=AdliNhQ_mQdWR77LWjMQfYRoTXM5ewa8UGit2dxhbWVfmEoIIDIQk_wj02-z39C3UYA&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=2uEtv-H92iP5-QOf5kiNBA&oh=00_AfZlpOuikOLg_IfFweCX3oLvGJAmwZrlITn1bwW-moHDcw&oe=68E178F7"
                alt="Activity 7"
                className="img-fluid"
              />
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div>
              <img
                src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/542012950_1383185696903545_337879688610227709_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeHDcEuznyJM8vo4xiv58rAtaZCpGhOfB1VpkKkaE58HVaoPyvKmuliybRBOmpR8mJr844kKtxWttyFlUQjncglO&_nc_ohc=0gywoD2D2kgQ7kNvwGHPX3q&_nc_oc=AdnZAfIwm_rqxhzqvEei9K5bGyAQqiEUxMRdJch9AvFix_FQ6Tc5oF1g0LEYFopbNy0&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=Pd4ygDKMOUJ8iIMeJiR2kQ&oh=00_AfYE-lznsbD1O7I-X8bQVAOqUlMT9YuWrZaZV2UXD9Jx3Q&oe=68E18F2B"
                alt="Activity 8"
                className="img-fluid"
              />
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div>
              <img
                src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/541167699_1383178913570890_7362725218492245698_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeEtExWZ9PfDNVM6aAKU5g3GSnXC4aSuRs5KdcLhpK5Gzo10xqxQA1VHf9aCzMyQufLADKJhlzBCsEvod_jvfGa7&_nc_ohc=bsoOP6QynsoQ7kNvwFtjGPq&_nc_oc=AdkbnCBld1G08GbzBH_1mq6kkMTWnZub2-ce8fhGJHfxtUoY5lrSap76QBSoHl_d4fM&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=t2Y6BWvWBiArS_4PG64xng&oh=00_Afa_SHIAYbLoUOUC9ecQzvag5zcEIXEEYk9_E5ZdqgnlxA&oe=68E187CF"
                alt="Activity 9"
                className="img-fluid"
              />
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div>
              <img
                src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/541035367_1383185666903548_4862932470845394169_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGCEWyJVp_lzZpRCrTzAhY3NnJiDdxcPvY2cmIN3Fw-9rxEsicoBMwaugEZ7ORUAPD5LGd7DP6dBw8_XKfB2IK6&_nc_ohc=sM7btYdxmTgQ7kNvwGeSBHO&_nc_oc=AdkJ6Bkd7j43vQyyLG7ikHsJQcnU_RfFN1RBehLxy9tPJQovqU4TNtFrzU81tkTr3A0&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=ykH6g3KvYhaTLeVv-XnUHA&oh=00_Afbio1gBpMVZWmqTp4221yBwCx2mUiep4S9V-BSJK1uQPg&oe=68E17F61"
                alt="Activity 10"
                className="img-fluid"
              />
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div>
              <img
                src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/540994921_1383185646903550_8592205698584018574_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeE94vSvIYL-xDUyaqAJLfgEaZRF2KupATtplEXYq6kBO_QktqCR86MnuIULsjIJuP9mnCC-ehEDBGopUb7HcW-8&_nc_ohc=CEXpwxS8kxMQ7kNvwFDxxsL&_nc_oc=AdkWgXPQ6z6vOiZxcMf1YNMIaz4geADrzxhdM58V2eRulQFrODKEA7WyPfrud_QEEEo&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=Jh_wY-Za7q8mcFJ8N4muDQ&oh=00_AfZHmwujOdwIGAjjxY__ZEfVv7Nzr4XsDYaYdaev7COULg&oe=68E18F1A"
                alt="Activity 11"
                className="img-fluid"
              />
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div>
              <img
                src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/541594219_1383185563570225_6743088212018473740_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeFG6BqDMxt3mm0B1e-Uquggs8dYe6MmYq-zx1h7oyZirzdbAoV-h7nReF3m-crJXxtVYHccOQkgnh7RFwuXhByb&_nc_ohc=kuQLTHj4hAUQ7kNvwESkFmX&_nc_oc=AdnjDTSFv9LLKystLznRFU_Zr5XGw7vQiSwrgD4tLHbGNfxnj8Do0dKFsa6PS3lxj1M&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=0bdYn2pyVwB6cAHJL3076Q&oh=00_AfbO0V3RCO4XC3uBuy4G_MGogtgDb3V26qor4ok1EYvolw&oe=68E19256"
                alt="Activity 12"
                className="img-fluid"
              />
            </div>
          </Carousel.Item>
        </Carousel>
      </div>

      {/* Overview without border */}
      <div className="container my-5 bg-secondary p-4 rounded">
        <h2 className="text-center fw-bold">Discover Reliance Academy</h2>
        <p className="text-center">
          For parents seeking a nurturing, engaging space that prioritizes early
          learning and fun, Reliance Academy offers a cozy, child-centered
          experience. Our kindergarten fosters creativity, social skills, and
          foundational knowledge in a safe, vibrant environment.
        </p>
      </div>
    </div>
  );
}

export default Home;
