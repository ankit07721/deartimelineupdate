jQuery(document).ready(function ($) {
    "use strict";

    // --- REPEATER LOGIC ---
    const $repeaterContainer = $('#tsp-repeater-rows');
    const $addRowBtn = $('#tsp-add-row-btn');

    function initDatePicker($elements) {
        if (typeof flatpickr !== 'undefined') {
            $elements.flatpickr({
                dateFormat: "Y-m-d",
                disableMobile: true,
                theme: "light"
            });
        }
    }

    // Initialize the first row
    initDatePicker($('.dearti-datepicker'));

    $addRowBtn.on('click', function () {
        const $firstRow = $repeaterContainer.find('.tsp-repeater-row').first();
        const $newRow = $firstRow.clone();

        // Clear inputs
        $newRow.find('input, textarea').val('');

        // Remove existing flatpickr instance if cloned
        if ($newRow.find('.dearti-datepicker').get(0)._flatpickr) {
            $newRow.find('.dearti-datepicker').get(0)._flatpickr.destroy();
        }

        // Add remove button if it doesn't have one
        if ($newRow.find('.tsp-remove-row-btn').length === 0) {
            $newRow.append('<button type="button" class="tsp-remove-row-btn" style="position:absolute; top:10px; right:10px; background:#fee2e2; color:#ef4444; border:none; border-radius:50%; width:24px; height:24px; cursor:pointer; font-size:12px; font-weight:bold; display:flex; align-items:center; justify-content:center;">&times;</button>');
        }

        $repeaterContainer.append($newRow);

        // Init datepicker on the new row
        initDatePicker($newRow.find('.dearti-datepicker'));
    });

    $(document).on('click', '.tsp-remove-row-btn', function () {
        $(this).closest('.tsp-repeater-row').remove();
    });

    // --- AJAX EVENT CREATION ---
    $('#tsp-add-event-form').on('submit', function (e) {
        e.preventDefault();
        const $form = $(this);
        const $status = $('#tsp-form-status');
        const formData = new FormData(this);

        formData.append('action', 'dearti_create_event');
        formData.append('security', dearti_ajax.nonce);

        $status.text('Publishing Events...').css('color', '#4f46e5');
        $form.find('button').prop('disabled', true).css('opacity', '0.5');

        $.ajax({
            url: dearti_ajax.ajax_url,
            type: 'POST',
            data: formData,
            processData: false,
            contentType: false,
            success: function (response) {
                if (response.success) {
                    $status.text(response.data).css('color', '#22c55e');
                    setTimeout(() => location.reload(), 1500);
                } else {
                    $status.text(response.data).css('color', '#ef4444');
                    $form.find('button').prop('disabled', false).css('opacity', '1');
                }
            },
            error: function () {
                $status.text('Connection error.').css('color', '#ef4444');
                $form.find('button').prop('disabled', false).css('opacity', '1');
            }
        });
    });

    // Simple close logic for the Add New Event modal
    $(document).on('click', '#tsp-add-modal-overlay, .tsp-close-btn', function (e) {
        if (e.target === this || $(e.target).hasClass('tsp-close-btn')) {
            $(this).closest('.tsp-modal-overlay').fadeOut(300);
        }
    });

    // --- SCROLL REVEAL ANIMATION ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                $(entry.target).addClass('is-visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    $('.tsp-reveal').each(function () {
        revealObserver.observe(this);
    });

    $(document).on('keydown', function (e) {
        if (e.key === 'Escape' && $('.tsp-modal-overlay:visible').length) {
            $('.tsp-modal-overlay:visible').fadeOut(300);
        }
    });

    // --- ADMIN IMAGE SELECTOR ---
    let dearti_media_frame;
    $(document).on('click', '#dearti_select_image', function (e) {
        e.preventDefault();

        // If the frame already exists, open it.
        if (dearti_media_frame) {
            dearti_media_frame.open();
            return;
        }

        // Create the media frame.
        dearti_media_frame = wp.media({
            title: 'Select Featured Image',
            button: { text: 'Use this image' },
            multiple: false
        });

        // When an image is selected, run a callback.
        dearti_media_frame.on('select', function () {
            const attachment = dearti_media_frame.state().get('selection').first().toJSON();
            $('#dearti_image_id').val(attachment.id);
            $('#dearti-image-preview').html('<img src="' + attachment.url + '" style="width:100%; height:auto;">');
            $('#dearti_remove_image').show();
        });

        // Finally, open the modal.
        dearti_media_frame.open();
    });

    $(document).on('click', '#dearti_remove_image', function (e) {
        e.preventDefault();
        $('#dearti_image_id').val('');
        $('#dearti-image-preview').html('<span class="dashicons dashicons-format-image" style="font-size: 40px; width: 40px; height: 40px; color: #94a3b8;"></span>');
        $(this).hide();
    });

    // --- ADMIN QUICK ADD EVENT (Live Preview + button) ---
    if ($('#dearti-quick-add-btn').length) {

        // Init datepicker with mm/dd/yyyy display format
        if (typeof flatpickr !== 'undefined') {
            flatpickr('#dearti-quick-date', {
                dateFormat: "Y-m-d",
                altFormat: "m/d/Y",
                altInput: true,
                disableMobile: true
            });
        }

        // Open modal
        $(document).on('click', '#dearti-quick-add-btn', function () {
            $('#dearti-quick-add-overlay').fadeIn(200).css('display', 'flex');
        });

        function closeQuickAdd() {
            $('#dearti-quick-add-overlay').fadeOut(200);
            $('#dearti-quick-add-form')[0].reset();
            $('#dearti-quick-image-id').val('');
            $('#dearti-quick-img-preview').html('<span class="dashicons dashicons-format-image" style="font-size:40px; width:40px; height:40px; color:#94a3b8;"></span>');
            $('#dearti-quick-remove-image').hide();
            $('#dearti-quick-status').text('').css('color', '');
            $('#dearti-quick-add-form button[type="submit"]').prop('disabled', false).css('opacity', '1');
        }

        $(document).on('click', '#dearti-quick-add-close, #dearti-quick-cancel', closeQuickAdd);

        $(document).on('click', '#dearti-quick-add-overlay', function (e) {
            if (e.target === this) closeQuickAdd();
        });

        // Media uploader for quick-add
        var dearti_quick_media_frame;
        $(document).on('click', '#dearti-quick-select-image', function (e) {
            e.preventDefault();
            if (dearti_quick_media_frame) {
                dearti_quick_media_frame.open();
                return;
            }
            dearti_quick_media_frame = wp.media({
                title: 'Select Featured Image',
                button: { text: 'Use this image' },
                multiple: false
            });
            dearti_quick_media_frame.on('select', function () {
                var attachment = dearti_quick_media_frame.state().get('selection').first().toJSON();
                $('#dearti-quick-image-id').val(attachment.id);
                $('#dearti-quick-img-preview').html('<img src="' + attachment.url + '" style="width:100%; height:auto;">');
                $('#dearti-quick-remove-image').show();
            });
            dearti_quick_media_frame.open();
        });

        $(document).on('click', '#dearti-quick-remove-image', function (e) {
            e.preventDefault();
            $('#dearti-quick-image-id').val('');
            $('#dearti-quick-img-preview').html('<span class="dashicons dashicons-format-image" style="font-size:40px; width:40px; height:40px; color:#94a3b8;"></span>');
            $(this).hide();
        });

        // Form submission
        $('#dearti-quick-add-form').on('submit', function (e) {
            e.preventDefault();
            var $form = $(this);
            var $status = $('#dearti-quick-status');
            var $submitBtn = $form.find('button[type="submit"]');

            // Get date in Y-m-d format from flatpickr
            var dateVal = '';
            var dateInput = document.getElementById('dearti-quick-date');
            if (dateInput && dateInput._flatpickr && dateInput._flatpickr.selectedDates.length > 0) {
                dateVal = dateInput._flatpickr.formatDate(dateInput._flatpickr.selectedDates[0], 'Y-m-d');
            }

            var data = {
                action: 'dearti_admin_quick_add_event',
                security: dearti_ajax.nonce,
                title: $form.find('[name="title"]').val(),
                date: dateVal,
                color: $form.find('[name="color"]').val(),
                description: $form.find('[name="description"]').val(),
                img_width: $form.find('[name="img_width"]').val(),
                img_height: $form.find('[name="img_height"]').val(),
                image_id: $form.find('[name="image_id"]').val()
            };

            $status.text('Creating event...').css('color', '#4f46e5');
            $submitBtn.prop('disabled', true).css('opacity', '0.5');

            $.post(dearti_ajax.ajax_url, data, function (response) {
                if (response.success) {
                    $status.text('Event created! Refreshing preview...').css('color', '#22c55e');
                    setTimeout(function () {
                        closeQuickAdd();
                        // Refresh preview via AJAX
                        $.post(dearti_ajax.ajax_url, {
                            action: 'dearti_render_preview',
                            security: dearti_ajax.nonce
                        }, function (html) {
                            $('#dearti-preview-content').html(html);
                            // Re-init horizontal navigation
                            var hWrappers = document.querySelectorAll('.deartimeline-horizontal-wrapper');
                            for (var i = 0; i < hWrappers.length; i++) {
                                if (window.deartiInitHorizontal) {
                                    window.deartiInitHorizontal(hWrappers[i]);
                                }
                            }
                            // Re-init reveal animations
                            $('.tsp-reveal').each(function () {
                                revealObserver.observe(this);
                            });
                        });
                    }, 1000);
                } else {
                    $status.text(response.data).css('color', '#ef4444');
                    $submitBtn.prop('disabled', false).css('opacity', '1');
                }
            }, 'json').fail(function () {
                $status.text('Connection error.').css('color', '#ef4444');
                $submitBtn.prop('disabled', false).css('opacity', '1');
            });
        });
    }

    // --- HORIZONTAL TIMELINE NAVIGATION ---
    // Pure Vanilla JS — no heavy slider library needed
    !(function () {
        'use strict';

        function initHorizontal(wrapper) {
            var track = wrapper.querySelector('.deartimeline-track');
            var prev = wrapper.querySelector('.dearti-h-prev');
            var next = wrapper.querySelector('.dearti-h-next');
            if (!track || !prev || !next) return;

            function update() {
                var sl = track.scrollLeft;
                var ms = track.scrollWidth - track.clientWidth;
                prev.disabled = sl <= 4;
                next.disabled = sl >= ms - 4;
            }

            function scrollBy(dir) {
                var item = track.querySelector('.dearti-h-item');
                if (!item) return;
                track.scrollBy({ left: (item.offsetWidth + 32) * dir, behavior: 'smooth' });
            }

            prev.addEventListener('click', function () { scrollBy(-1); });
            next.addEventListener('click', function () { scrollBy(1); });

            var ticking = false;
            track.addEventListener('scroll', function () {
                if (!ticking) {
                    window.requestAnimationFrame(function () {
                        update();
                        ticking = false;
                    });
                    ticking = true;
                }
            });

            // Re-check on resize (debounced)
            var rt;
            window.addEventListener('resize', function () {
                clearTimeout(rt);
                rt = setTimeout(update, 120);
            });

            update();
        }

        // Expose for dynamic re-init after preview refresh
        window.deartiInitHorizontal = initHorizontal;

        var wrappers = document.querySelectorAll('.deartimeline-horizontal-wrapper');
        for (var i = 0; i < wrappers.length; i++) {
            initHorizontal(wrappers[i]);
        }
    })();
});
