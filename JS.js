
        //  menjalankan fungsi JavaScript setelah seluruh konten halaman (HTML) selesai dimuat
        document.addEventListener('DOMContentLoaded', function() {
            
            //  menghubungkan JavaScript dengan elemen HTML agar bisa mengakses HTML tersebut
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Fungsi ini mengubah gambar status kalkulator menjadi “Sukses”, “Error”, atau “Normal” sesuai keadaan perhitungan. 
            const imgNormal = 'https://placehold.co/400x70/C9A7E4/F3E5AB?text=Rapunzel Calculator';
            const imgSuccess = 'https://placehold.co/400x70/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Jika tidak ada status sukses atau error, gambar dikembalikan ke kondisi normal bertuliskan “Rapunzel Calculator”.
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Jelaskan Kodingan ini apa 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Fungsi ini menghapus seluruh isi layar kalkulator dan mengembalikan gambar ke tampilan normal.
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
             Fungsi ini menghapus satu karakter terakhir dari input yang sedang ditampilkan di layar kalkulator
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              menambahkan angka atau simbol yang ditekan pengguna ke layar kalkulator 
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              menghitung hasil dari input di layar menggunakan eval()
              menampilkan hasilnya, serta mengganti gambar jadi “Sukses” jika valid atau “Error” jika salah.
             */
            function calculateResult() {
                //  Bagian ini mengecek apakah input kosong;
                // jika iya, tampilkan pesan “Kosong!” dan gambar error sebentar sebelum dibersihkan.
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Kode ini membersihkan layar otomatis setelah 1,5 detik. 
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Mengganti simbol persen (%) dengan operasi pembagian 100 atau menjadi desimal agar dapat dihitung
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Jelaskan Kodingan ini apa 
                    ); 
                    
                    //  mengecek hasil perhitungan itu angka yang valid, bukan Infinity, -Infinity, atau NaN (Not a Number)
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Menampilkan gambar sukses setelah hasil perhitungan valid
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Menampilkan gambar error apabila hasil perhitungan tidak valid. 
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Memberi fungsi klik ke semua tombol kalkulator agar setiap tombol bisa menjalankan aksi tertentu (C, DEL, =, dll)
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  menjelaskan fungsi tombol C, DEL dan =  
                    switch(value) {
                        case 'C':
                            //  menghapus semua angka pada tampilan
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  menghapus angka satu persatu dari angka/operasi terbaru
                            deleteLastChar();
                            break;
                        case '=':
                            //  menampilkan hasil pada tampilan
                            calculateResult();
                            break;
                        default:
                            //  menampilkan gambar sukses setelah hasil perhitungan valid dan menampilkan gambar error apabila hasil perhitungan tidak valid
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Membuat kalkulator bisa dikontrol lewat keyboard (angka, operator, Enter, Backspace, dan Escape)
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
