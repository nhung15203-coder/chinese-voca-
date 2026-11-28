/**
 * Teacher Settings, PIN Security, Students & Backup Feature
 */
(function (root) {
  'use strict';
  root.AppState = root.AppState || {
    currentView: 'dashboard',
    activeVocabSet: null,
    activeStudent: null,
    isTeacherAuthenticated: false,
    isTeacherPreviewMode: false
  };
  root.AppRegistry = root.AppRegistry || {};
  const AppState = root.AppState;
  const R = root.AppRegistry;

  function loadTeacherSettings() {
    const s = DataStore.getSettings();
    document.getElementById('cfgQuestionCount').value = s.questionCount || 0;
    document.getElementById('cfgStrictTone').checked = !!s.isStrictTone;
    document.getElementById('cfgLiveToneConvert').checked = !!s.liveToneConvert;
    document.getElementById('cfgAutoSpeak').checked = !!s.autoSpeak;
    document.getElementById('cfgRandomOrder').checked = !!s.randomOrder;
    document.getElementById('cfgAllowRetry').value = s.allowRetryCount || 0;

    const pinCheck = document.getElementById('cfgRequirePin');
    if (pinCheck) pinCheck.checked = DataStore.isPinRequired();

    renderAdminPinSettingsCard();
  }

  function renderAdminPinSettingsCard() {
    const badge = document.getElementById('adminPinStatusBadge');
    const updatedTime = document.getElementById('adminPinUpdatedTime');
    if (!badge) return;

    const isDefault = DataStore.isDefaultPin();
    if (isDefault) {
      badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200';
      badge.innerHTML = '<i data-lucide="alert-triangle" class="w-3.5 h-3.5 text-amber-600"></i><span>Đang dùng mã mặc định (1234) - Khuyến nghị đổi</span>';
    } else {
      badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200';
      badge.innerHTML = '<i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-600"></i><span>Đã thiết lập mã PIN bảo mật riêng</span>';
    }

    if (updatedTime) {
      const lastUp = DataStore.getPinLastUpdated();
      if (lastUp) {
        try {
          const d = new Date(lastUp);
          updatedTime.textContent = `Cập nhật: ${d.toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'})} ngày ${d.toLocaleDateString('vi-VN')}`;
        } catch (e) {
          updatedTime.textContent = 'Đã cập nhật gần đây';
        }
      } else {
        updatedTime.textContent = isDefault ? 'Chưa thay đổi lần nào' : 'Đã lưu trên thiết bị';
      }
    }
    R.refreshIcons();
  }

  function saveTeacherSettings() {
    const newSettings = {
      questionCount: parseInt(document.getElementById('cfgQuestionCount').value, 10),
      isStrictTone: document.getElementById('cfgStrictTone').checked,
      liveToneConvert: document.getElementById('cfgLiveToneConvert').checked,
      autoSpeak: document.getElementById('cfgAutoSpeak').checked,
      randomOrder: document.getElementById('cfgRandomOrder').checked,
      allowRetryCount: parseInt(document.getElementById('cfgAllowRetry').value, 10)
    };
    DataStore.updateSettings(newSettings);

    const pinCheck = document.getElementById('cfgRequirePin');
    if (pinCheck) {
      DataStore.setPinRequired(pinCheck.checked);
    }

    alert('Đã lưu cấu hình bài kiểm tra thành công!');
  }

  // ==========================================
  // QUẢN LÝ MẬT KHẨU & BẢO MẬT ADMIN
  // ==========================================

  function showChangePinModal() {
    const cur = document.getElementById('inputCurrentAdminPin');
    const n = document.getElementById('inputNewAdminPin');
    const c = document.getElementById('inputConfirmAdminPin');
    const alertMsg = document.getElementById('changePinAlertMsg');
    const matchText = document.getElementById('pinMatchStatusText');
    const strengthBar = document.getElementById('pinStrengthBar');
    const strengthText = document.getElementById('pinStrengthText');

    if (cur) cur.value = '';
    if (n) n.value = '';
    if (c) c.value = '';
    if (alertMsg) {
      alertMsg.className = 'hidden';
      alertMsg.textContent = '';
    }
    if (matchText) {
      matchText.className = 'hidden';
      matchText.textContent = '';
    }
    if (strengthBar) {
      strengthBar.className = 'h-full w-0 bg-rose-500 transition-all duration-300';
      strengthBar.style.width = '0%';
    }
    if (strengthText) {
      strengthText.textContent = 'Chưa nhập';
      strengthText.className = 'text-[10px] font-bold text-slate-400';
    }

    const modal = document.getElementById('modalChangeAdminPin');
    if (modal) modal.classList.remove('hidden');
    R.refreshIcons();
    if (cur) setTimeout(() => cur.focus(), 100);
  }

  function closeChangePinModal() {
    const modal = document.getElementById('modalChangeAdminPin');
    if (modal) modal.classList.add('hidden');
  }

  function toggleInputVisibility(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    if (!input) return;
    if (input.type === 'password') {
      input.type = 'text';
      if (icon) icon.setAttribute('data-lucide', 'eye-off');
    } else {
      input.type = 'password';
      if (icon) icon.setAttribute('data-lucide', 'eye');
    }
    R.refreshIcons();
  }

  function checkNewPinStrength(val) {
    const strengthBar = document.getElementById('pinStrengthBar');
    const strengthText = document.getElementById('pinStrengthText');
    if (!strengthBar || !strengthText) return;

    const trimmed = (val || '').trim();
    if (!trimmed) {
      strengthBar.style.width = '0%';
      strengthBar.className = 'h-full w-0 bg-slate-300 transition-all duration-300';
      strengthText.textContent = 'Chưa nhập';
      strengthText.className = 'text-[10px] font-bold text-slate-400';
      return;
    }

    let score = 0;
    if (trimmed.length >= 4) score += 1;
    if (trimmed.length >= 6) score += 1;
    if (/\d/.test(trimmed) && /[a-zA-Z]/.test(trimmed)) score += 1;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(trimmed)) score += 1;

    if (trimmed.length < 4) {
      strengthBar.style.width = '25%';
      strengthBar.className = 'h-full bg-rose-500 transition-all duration-300';
      strengthText.textContent = 'Quá ngắn (< 4 ký tự)';
      strengthText.className = 'text-[10px] font-bold text-rose-600';
    } else if (score <= 1) {
      strengthBar.style.width = '40%';
      strengthBar.className = 'h-full bg-amber-500 transition-all duration-300';
      strengthText.textContent = 'Bình thường (4-5 số)';
      strengthText.className = 'text-[10px] font-bold text-amber-600';
    } else if (score === 2) {
      strengthBar.style.width = '75%';
      strengthBar.className = 'h-full bg-indigo-500 transition-all duration-300';
      strengthText.textContent = 'Khá tốt';
      strengthText.className = 'text-[10px] font-bold text-indigo-600';
    } else {
      strengthBar.style.width = '100%';
      strengthBar.className = 'h-full bg-emerald-500 transition-all duration-300';
      strengthText.textContent = 'Rất mạnh & An toàn';
      strengthText.className = 'text-[10px] font-bold text-emerald-600';
    }

    checkPinConfirmationMatch();
  }

  function checkPinConfirmationMatch() {
    const newPin = (document.getElementById('inputNewAdminPin')?.value || '').trim();
    const confirmPin = (document.getElementById('inputConfirmAdminPin')?.value || '').trim();
    const matchText = document.getElementById('pinMatchStatusText');
    if (!matchText) return;

    if (!confirmPin) {
      matchText.classList.add('hidden');
      return;
    }

    matchText.classList.remove('hidden');
    if (newPin === confirmPin) {
      matchText.className = 'text-[10px] font-bold text-emerald-600 mt-1';
      matchText.textContent = '✓ Mật khẩu xác nhận trùng khớp!';
    } else {
      matchText.className = 'text-[10px] font-bold text-rose-600 mt-1';
      matchText.textContent = '✗ Mật khẩu xác nhận chưa khớp!';
    }
  }

  function submitChangeAdminPin() {
    const cur = (document.getElementById('inputCurrentAdminPin')?.value || '').trim();
    const n = (document.getElementById('inputNewAdminPin')?.value || '').trim();
    const c = (document.getElementById('inputConfirmAdminPin')?.value || '').trim();
    const alertMsg = document.getElementById('changePinAlertMsg');

    const res = DataStore.changeTeacherPin(cur, n, c);

    if (alertMsg) {
      alertMsg.classList.remove('hidden');
      if (res.success) {
        alertMsg.className = 'px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800';
        alertMsg.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600"></i><span>${res.message}</span>`;
        R.refreshIcons();

        renderAdminPinSettingsCard();
        R.updateRoleTeacherPinDisplay();

        setTimeout(() => {
          closeChangePinModal();
        }, 1200);
      } else {
        alertMsg.className = 'px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 bg-rose-50 border border-rose-200 text-rose-800';
        alertMsg.innerHTML = `<i data-lucide="alert-circle" class="w-4 h-4 text-rose-600"></i><span>${res.message}</span>`;
        R.refreshIcons();
      }
    }
  }

  function confirmResetAdminPin() {
    const confirmed = confirm('Bạn có chắc chắn muốn đặt lại mật khẩu Quản trị viên về mặc định là 1234 không?');
    if (confirmed) {
      const res = DataStore.resetTeacherPinToDefault();
      alert(res.message);
      renderAdminPinSettingsCard();
      R.updateRoleTeacherPinDisplay();
    }
  }

  function showForgotPinModal() {
    const modal = document.getElementById('modalForgotPin');
    if (modal) modal.classList.remove('hidden');
    R.refreshIcons();
  }

  function closeForgotPinModal() {
    const modal = document.getElementById('modalForgotPin');
    if (modal) modal.classList.add('hidden');
  }

  function executeResetAdminPinFromModal() {
    DataStore.resetTeacherPinToDefault();
    closeForgotPinModal();
    R.updateRoleTeacherPinDisplay();
    alert('Đã khôi phục mã PIN Quản trị viên về 1234 thành công! Bạn có thể nhập 1234 để đăng nhập ngay bây giờ.');
    const pinInput = document.getElementById('roleTeacherPinInput');
    if (pinInput) {
      pinInput.value = '1234';
      pinInput.focus();
    }
  }

  // Quản lý học sinh trong giáo viên
  function renderTeacherStudents() {
    const container = document.getElementById('teacherStudentList');
    if (!container) return;

    const students = DataStore.getStudents();
    container.innerHTML = students.map(s => {
      const isSelected = s.id === AppState.activeStudent.id;
      return `
        <div onclick="App.selectStudentForTeacher('${s.id}')" class="p-3 rounded-xl border cursor-pointer transition flex items-center justify-between ${isSelected ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-200 hover:bg-slate-50'}">
          <div class="flex items-center gap-2.5">
            <span class="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">
              ${s.name.charAt(0).toUpperCase()}
            </span>
            <div>
              <h5 class="font-bold text-slate-800 text-xs">${s.name}</h5>
              <span class="text-[11px] text-slate-400">Mã: ${s.code || 'HS'}</span>
            </div>
          </div>
          <button onclick="event.stopPropagation(); App.deleteStudent('${s.id}')" class="text-slate-400 hover:text-rose-600 p-1">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      `;
    }).join('');

    renderTeacherStudentDetail();
    R.refreshIcons();
  }

  function selectStudentForTeacher(studentId) {
    R.selectStudent(studentId);
    renderTeacherStudents();
  }

  function renderTeacherStudentDetail() {
    if (!AppState.activeStudent) return;
    const nameEl = document.getElementById('teacherStudentDetailName');
    const codeEl = document.getElementById('teacherStudentDetailCode');
    const histTable = document.getElementById('teacherStudentHistoryTable');
    const weakBox = document.getElementById('teacherStudentWeakWords');

    if (nameEl) nameEl.textContent = AppState.activeStudent.name;
    if (codeEl) codeEl.textContent = `Mã học sinh: ${AppState.activeStudent.code || 'HS'}`;

    // Lịch sử thi
    const history = AppState.activeStudent.studyHistory || [];
    if (histTable) {
      if (history.length === 0) {
        histTable.innerHTML = '<p class="text-slate-400 py-3 text-center">Học sinh này chưa có lịch sử làm bài.</p>';
      } else {
        histTable.innerHTML = history.map(item => {
          const dateStr = new Date(item.timestamp).toLocaleDateString('vi-VN');
          return `
            <div class="py-2 flex items-center justify-between">
              <div>
                <span class="font-bold text-slate-800">${item.setName || 'Bộ từ'}</span>
                <span class="text-slate-400 block text-[11px]">${dateStr} • ${item.mode}</span>
              </div>
              <span class="font-extrabold text-indigo-600">${item.score}/${item.total} câu</span>
            </div>
          `;
        }).join('');
      }
    }

    // Các từ hay sai
    if (weakBox) {
      const statsMap = AppState.activeStudent.wordStats || {};
      const weakItems = Object.keys(statsMap)
        .map(id => {
          const word = (AppState.activeVocabSet.words || []).find(w => w.id === id);
          return word ? { ...word, wrongCount: statsMap[id].wrongCount } : null;
        })
        .filter(w => w && w.wrongCount > 0)
        .sort((a, b) => b.wrongCount - a.wrongCount);

      if (weakItems.length === 0) {
        weakBox.innerHTML = '<span class="text-slate-400 text-xs">Em này chưa có từ nào bị sai nhiều.</span>';
      } else {
        weakBox.innerHTML = weakItems.map(w => `
          <span class="px-2.5 py-1 bg-rose-50 text-rose-700 font-semibold rounded-lg border border-rose-200">
            ${w.hanzi} (${w.pinyin}) • Sai ${w.wrongCount} lần
          </span>
        `).join('');
      }
    }
  }

  function deleteStudent(studentId) {
    if (confirm('Bạn có chắc muốn xóa học sinh này và toàn bộ lịch sử thi?')) {
      if (DataStore.deleteStudent(studentId)) {
        AppState.activeStudent = DataStore.getCurrentStudent();
        R.renderStudentSelector();
        renderTeacherStudents();
      }
    }
  }

  // Modal: Thêm học sinh
  function showCreateStudentModal() {
    document.getElementById('modalStudentName').value = '';
    document.getElementById('modalStudentCode').value = '';
    document.getElementById('modalCreateStudent').classList.remove('hidden');
    document.getElementById('modalStudentName').focus();
  }

  function closeCreateStudentModal() {
    document.getElementById('modalCreateStudent').classList.add('hidden');
  }

  function confirmCreateStudent() {
    const name = document.getElementById('modalStudentName').value.trim();
    const code = document.getElementById('modalStudentCode').value.trim();
    if (!name) {
      alert('Vui lòng nhập tên học sinh!');
      return;
    }

    const newStu = DataStore.createStudent(name, code);
    AppState.activeStudent = newStu;
    DataStore.setCurrentStudent(newStu.id);

    closeCreateStudentModal();
    R.renderStudentSelector();
    renderTeacherStudents();
    R.renderDashboardStats();
  }

  // Sao lưu & Phục hồi
  function exportBackup() {
    DataStore.exportDatabaseJSON();
  }

  function handleRestoreFile(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      if (DataStore.restoreDatabaseJSON(e.target.result)) {
        alert('Khôi phục dữ liệu thành công!');
        window.location.reload();
      }
    };
    reader.readAsText(file, 'UTF-8');
  }

  function resetToDefaultSample() {
    if (confirm('Khôi phục lại dữ liệu mẫu gốc 36 từ HSK 1 - HSK 2? Toàn bộ dữ liệu hiện tại sẽ được thay bằng dữ liệu ban đầu.')) {
      localStorage.removeItem('CHINESE_VOCAB_MASTER_DB_V2');
      DataStore.loadDatabase();
      alert('Đã khôi phục dữ liệu mẫu gốc!');
      window.location.reload();
    }
  }

  // ==========================================
  // CHIA SẺ BÀI HỌC QUA LINK & MÃ QR
  // ==========================================


  function showTeacherPinModal() {
    const input = document.getElementById('inputTeacherPin');
    const err = document.getElementById('pinErrorMsg');
    if (input) input.value = '';
    if (err) err.classList.add('hidden');
    document.getElementById('modalTeacherPin').classList.remove('hidden');
    if (input) input.focus();
  }

  function closeTeacherPinModal() {
    document.getElementById('modalTeacherPin').classList.add('hidden');
  }

  function confirmTeacherPin() {
    const input = document.getElementById('inputTeacherPin');
    const err = document.getElementById('pinErrorMsg');
    const entered = (input ? input.value : '').trim();
    const correctPin = DataStore.getTeacherPin();

    if (entered === correctPin) {
      AppState.isTeacherAuthenticated = true;
      closeTeacherPinModal();
      R.navigateTo('teacher');
    } else {
      if (err) err.classList.remove('hidden');
      if (input) {
        input.value = '';
        input.focus();
      }
    }
  }

  // ==========================================
  // BÁO CÁO KẾT QUẢ GỬI THẦY / CÔ (ZALO)
  // ==========================================


  Object.assign(R, {
    loadTeacherSettings,
    renderAdminPinSettingsCard,
    saveTeacherSettings,
    showChangePinModal,
    closeChangePinModal,
    toggleInputVisibility,
    checkNewPinStrength,
    checkPinConfirmationMatch,
    submitChangeAdminPin,
    confirmResetAdminPin,
    showForgotPinModal,
    closeForgotPinModal,
    executeResetAdminPinFromModal,
    renderTeacherStudents,
    selectStudentForTeacher,
    renderTeacherStudentDetail,
    deleteStudent,
    showCreateStudentModal,
    closeCreateStudentModal,
    confirmCreateStudent,
    exportBackup,
    handleRestoreFile,
    resetToDefaultSample,
    showTeacherPinModal,
    closeTeacherPinModal,
    confirmTeacherPin
  });
})(typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this));
