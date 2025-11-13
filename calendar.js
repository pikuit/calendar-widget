(function ($) {
  $.fn.customCalendar = function () {
    const $input = this;
    let currentDate = new Date();

    function createCalendarHTML() {
      return `
        <div class="calendar-widget">
          <div class="calendar-header">
            <span class="prev-year">«</span>
            <span class="prev-month">‹</span>
            <span class="month-year"></span>
            <span class="next-month">›</span>
            <span class="next-year">»</span>
          </div>
          <div class="calendar-days">
            <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div><div>S</div>
          </div>
          <div class="calendar-dates"></div>
          <div class="calendar-footer">
            <button type="button" class="today-btn">Today</button>
            <button type="button" class="clear-btn">Clear</button>
            <button type="button" class="close-btn">Close</button>
          </div>
        </div>`;
    }

    function renderCalendar($calendar, date) {
      const $monthYear = $calendar.find('.month-year');
      const $dates = $calendar.find('.calendar-dates');
      const today = new Date();
      const year = date.getFullYear();
      const month = date.getMonth();
      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      $monthYear.text(date.toLocaleString('default', { month: 'long' }) + ' ' + year);
      $dates.empty();

      for (let i = 0; i < firstDay; i++) {
        $dates.append('<div></div>');
      }

      for (let d = 1; d <= daysInMonth; d++) {
        const dayDate = new Date(year, month, d);
        const isoDate = dayDate.toISOString().split('T')[0];
        const isFuture = dayDate > today;
        const className = isFuture ? 'future' : '';
        $dates.append(`<div class="${className}" data-date="${isoDate}">${d}</div>`);
      }
    }

    function bindEvents($calendar) {
      $calendar.on('click', '.calendar-dates div:not(.future)', function () {
        $input.val($(this).data('date'));
        $calendar.remove();
      });

      $calendar.on('click', '.prev-month', function () {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar($calendar, currentDate);
      });

      $calendar.on('click', '.next-month', function () {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar($calendar, currentDate);
      });

      $calendar.on('click', '.prev-year', function () {
        currentDate.setFullYear(currentDate.getFullYear() - 1);
        renderCalendar($calendar, currentDate);
      });

      $calendar.on('click', '.next-year', function () {
        currentDate.setFullYear(currentDate.getFullYear() + 1);
        renderCalendar($calendar, currentDate);
      });

      $calendar.on('click', '.today-btn', function () {
        const today = new Date().toISOString().split('T')[0];
        $input.val(today);
        $calendar.remove();
      });

      $calendar.on('click', '.clear-btn', function () {
        $input.val('');
        $calendar.remove();
      });

      $calendar.on('click', '.close-btn', function () {
        $calendar.remove();
      });
    }

    $input.on('focus', function () {
      $('.calendar-widget').remove(); // Remove any existing calendar
      const $calendar = $(createCalendarHTML()).insertAfter($input);
      currentDate = new Date();
      renderCalendar($calendar, currentDate);
      bindEvents($calendar);
    });

    return this;
  };
})(jQuery);