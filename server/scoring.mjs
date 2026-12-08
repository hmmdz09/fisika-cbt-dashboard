import {
  TP_LIST,
  KKTP_LEVEL_LABELS,
  DIAGNOSTIK_KOGNITIF_RUBRIC,
  DIAGNOSTIK_NON_KOGNITIF_RUBRIC,
} from './seedCurriculum.mjs';

const TP_MAP = Object.fromEntries(TP_LIST.map((tp) => [tp.code, tp]));

export function mapPercentageToKktp(pct, thresholds = { layak: 26, cakap: 51, mahir: 76 }) {
  if (pct >= thresholds.mahir) return 4;
  if (pct >= thresholds.cakap) return 3;
  if (pct >= thresholds.layak) return 2;
  return 1;
}

function evaluateNonCognitiveQuestions(questions, answers) {
  let totalScore = 0;
  let maxScore = 0;
  const aspectScores = [];
  let supportSelections = [];
  let supportOtherText = '';
  const itemReviews = [];

  for (const q of questions) {
    const ans = answers[String(q.id)];
    if (q.question_type === 'likert') {
      maxScore += 4;
      const selectedKey = typeof ans === 'string' ? ans : ans?.choice || '';
      const opt = q.options.find((o) => o.key === selectedKey);
      const itemScore = opt ? Number(opt.score || 0) : 0;
      totalScore += itemScore;
      aspectScores.push({
        questionId: q.id,
        orderIndex: q.order_index,
        aspect: q.iktp_code,
        choice: selectedKey || null,
        choiceLabel: opt ? opt.text : 'Tidak diisi',
        score: itemScore,
        maxScore: 4,
      });
      itemReviews.push({
        questionId: q.id,
        orderIndex: q.order_index,
        tpCode: q.tp_code,
        iktpCode: q.iktp_code,
        questionType: q.question_type,
        prompt: q.prompt,
        selectedChoice: selectedKey || null,
        selectedLabel: opt ? opt.text : 'Tidak diisi',
        score: itemScore,
        maxScore: 4,
      });
    } else if (q.question_type === 'multiselect') {
      const selectedKeys = Array.isArray(ans?.choices)
        ? ans.choices
        : Array.isArray(ans)
          ? ans
          : [];
      const otherNote = typeof ans?.otherText === 'string' ? ans.otherText.trim() : '';
      supportOtherText = otherNote;
      supportSelections = selectedKeys
        .map((key) => {
          const opt = q.options.find((o) => o.key === key);
          if (!opt) return null;
          if (key === 'lainnya' && otherNote) {
            return { key, label: `Lainnya: ${otherNote}` };
          }
          return { key, label: opt.text };
        })
        .filter(Boolean);

      itemReviews.push({
        questionId: q.id,
        orderIndex: q.order_index,
        tpCode: q.tp_code,
        iktpCode: q.iktp_code,
        questionType: q.question_type,
        prompt: q.prompt,
        selectedChoices: supportSelections,
        otherText: otherNote,
        score: null,
        maxScore: null,
      });
    }
  }

  const scaledTotal = Math.max(4, Math.min(16, totalScore));
  const matchedRubric =
    DIAGNOSTIK_NON_KOGNITIF_RUBRIC.find(
      (r) => scaledTotal >= r.min && scaledTotal <= r.max
    ) || DIAGNOSTIK_NON_KOGNITIF_RUBRIC[2];

  const specificNotes = [];
  const expItem = aspectScores.find((a) => a.aspect.toLowerCase().includes('pengalaman'));
  const confItem = aspectScores.find((a) => a.aspect.toLowerCase().includes('kepercayaan'));
  const interestItems = aspectScores.filter(
    (a) =>
      a.aspect.toLowerCase().includes('minat') ||
      a.aspect.toLowerCase().includes('motivasi')
  );

  if (interestItems.length > 0 && interestItems.every((item) => item.score >= 3)) {
    specificNotes.push(
      'Minat dan motivasi tinggi: pertahankan dengan konteks nyata (lampu rumah, senter, kabel pengisi daya) serta pertanyaan pemantik.'
    );
  }
  if (expItem && expItem.score <= 2) {
    specificNotes.push(
      'Pengalaman praktikum masih rendah: mulai dari praktik rangkaian dasar (baterai, kabel, lampu) sebelum masuk ke rangkaian campuran.'
    );
  }
  if (confItem && confItem.score <= 2) {
    specificNotes.push(
      'Kepercayaan diri praktikum perlu diperkuat: gunakan latihan bertahap dari mudah ke sulit dan kerja berpasangan.'
    );
  }

  return {
    score: totalScore,
    maxScore: maxScore || 16,
    percentage: maxScore > 0 ? Number(((totalScore / maxScore) * 100).toFixed(1)) : 0,
    correctCount: aspectScores.filter((a) => a.choice).length,
    totalCount: questions.length,
    category: matchedRubric.category,
    categoryTone: matchedRubric.tone,
    meaning: matchedRubric.profile,
    followUp: matchedRubric.followUp,
    specificNotes,
    aspectScores,
    supportSelections,
    supportOtherText,
    itemReviews,
  };
}

function evaluateMcqQuestions(questions, answers, kktpThresholds) {
  let correctCount = 0;
  const totalCount = questions.length;
  const tpCounters = {};
  const detectedMisconceptions = [];
  const itemReviews = [];

  for (const q of questions) {
    const ans = answers[String(q.id)];
    const selectedKey = typeof ans === 'string' ? ans.trim().toUpperCase() : '';
    const correctKey = String(q.correct_key || '').trim().toUpperCase();
    const isCorrect = Boolean(selectedKey && selectedKey === correctKey);

    if (isCorrect) {
      correctCount += 1;
    }

    const tpCode = q.tp_code || 'Umum';
    if (!tpCounters[tpCode]) {
      tpCounters[tpCode] = { total: 0, correct: 0 };
    }
    tpCounters[tpCode].total += 1;
    if (isCorrect) {
      tpCounters[tpCode].correct += 1;
    }

    let misconceptionNote = null;
    if (!isCorrect && selectedKey && q.misconceptions && q.misconceptions[selectedKey]) {
      misconceptionNote = q.misconceptions[selectedKey];
      detectedMisconceptions.push({
        questionId: q.id,
        orderIndex: q.order_index,
        tpCode,
        iktpCode: q.iktp_code,
        selectedKey,
        correctKey,
        note: misconceptionNote,
      });
    }

    const selectedOpt = q.options.find((o) => o.key === selectedKey);
    const correctOpt = q.options.find((o) => o.key === correctKey);

    itemReviews.push({
      questionId: q.id,
      orderIndex: q.order_index,
      tpCode,
      iktpCode: q.iktp_code,
      prompt: q.prompt,
      tableData: q.table_data,
      images: q.images,
      selectedKey: selectedKey || null,
      selectedText: selectedOpt ? selectedOpt.text : null,
      correctKey,
      correctText: correctOpt ? correctOpt.text : null,
      isCorrect,
      explanation: q.explanation,
      misconceptionNote,
    });
  }

  const percentage =
    totalCount > 0 ? Number(((correctCount / totalCount) * 100).toFixed(1)) : 0;

  const tpBreakdown = Object.entries(tpCounters)
    .sort(([a], [b]) => a.localeCompare(b, 'id', { numeric: true }))
    .map(([tpCode, counts]) => {
      const tpPct =
        counts.total > 0 ? Number(((counts.correct / counts.total) * 100).toFixed(1)) : 0;
      const level = mapPercentageToKktp(tpPct, kktpThresholds);
      const levelMeta = KKTP_LEVEL_LABELS[level];
      const tpMeta = TP_MAP[tpCode];
      return {
        tpCode,
        scope: tpMeta ? tpMeta.scope : tpCode,
        correct: counts.correct,
        total: counts.total,
        percentage: tpPct,
        kktpLevel: level,
        kktpLabel: levelMeta.label,
        kktpTone: levelMeta.tone,
        kktpDescription: tpMeta ? tpMeta.kktp[level] : '',
      };
    });

  return {
    correctCount,
    totalCount,
    percentage,
    tpBreakdown,
    misconceptions: detectedMisconceptions,
    itemReviews,
  };
}

export function evaluateSubmission(assessment, questions, rawAnswers, settings = {}) {
  const answers = rawAnswers && typeof rawAnswers === 'object' ? rawAnswers : {};
  const categoryType = assessment.assessment_type;
  const kktpThresholds = settings.kktpThresholds || {
    layak: 26,
    cakap: 51,
    mahir: 76,
  };

  if (categoryType === 'diagnostik_non_kognitif') {
    const nonCog = evaluateNonCognitiveQuestions(questions, answers);
    return {
      ...nonCog,
      tpBreakdown: [],
      misconceptions: [],
    };
  }

  if (categoryType === 'diagnostik') {
    const cogQuestions = questions.filter((q) => q.question_type === 'mcq');
    const nonCogQuestions = questions.filter((q) => q.question_type !== 'mcq');
    const mcq = evaluateMcqQuestions(cogQuestions, answers, kktpThresholds);

    const readyMin = Number(settings.readyThreshold ?? 75);
    const partialMin = Number(settings.partialThreshold ?? 50);
    let matched;
    if (mcq.percentage >= readyMin) {
      matched = DIAGNOSTIK_KOGNITIF_RUBRIC[0];
    } else if (mcq.percentage >= partialMin) {
      matched = DIAGNOSTIK_KOGNITIF_RUBRIC[1];
    } else {
      matched = DIAGNOSTIK_KOGNITIF_RUBRIC[2];
    }

    const nonCognitive =
      nonCogQuestions.length > 0
        ? evaluateNonCognitiveQuestions(nonCogQuestions, answers)
        : null;

    return {
      score: mcq.percentage,
      maxScore: 100,
      percentage: mcq.percentage,
      correctCount: mcq.correctCount,
      totalCount: mcq.totalCount,
      category: matched.category,
      categoryTone: matched.tone,
      meaning: matched.meaning,
      followUp: matched.followUp,
      tpBreakdown: mcq.tpBreakdown,
      misconceptions: mcq.misconceptions,
      itemReviews: mcq.itemReviews,
      nonCognitive,
    };
  }

  const mcq = evaluateMcqQuestions(questions, answers, kktpThresholds);

  if (categoryType === 'diagnostik_kognitif') {
    const readyMin = Number(settings.readyThreshold ?? 75);
    const partialMin = Number(settings.partialThreshold ?? 50);
    let matched;
    if (mcq.percentage >= readyMin) {
      matched = DIAGNOSTIK_KOGNITIF_RUBRIC[0];
    } else if (mcq.percentage >= partialMin) {
      matched = DIAGNOSTIK_KOGNITIF_RUBRIC[1];
    } else {
      matched = DIAGNOSTIK_KOGNITIF_RUBRIC[2];
    }

    return {
      score: mcq.percentage,
      maxScore: 100,
      percentage: mcq.percentage,
      correctCount: mcq.correctCount,
      totalCount: mcq.totalCount,
      category: matched.category,
      categoryTone: matched.tone,
      meaning: matched.meaning,
      followUp: matched.followUp,
      tpBreakdown: mcq.tpBreakdown,
      misconceptions: mcq.misconceptions,
      itemReviews: mcq.itemReviews,
    };
  }

  const overallLevel = mapPercentageToKktp(mcq.percentage, kktpThresholds);
  const levelInfo = KKTP_LEVEL_LABELS[overallLevel];
  const masteredCount = mcq.tpBreakdown.filter((tp) => tp.kktpLevel >= 3).length;

  return {
    score: mcq.percentage,
    maxScore: 100,
    percentage: mcq.percentage,
    correctCount: mcq.correctCount,
    totalCount: mcq.totalCount,
    category: levelInfo.label,
    categoryTone: levelInfo.tone,
    meaning: `${masteredCount} dari ${mcq.tpBreakdown.length} Tujuan Pembelajaran mencapai minimal kategori Cakap.`,
    followUp:
      overallLevel >= 3
        ? 'Telah memenuhi kriteria ketercapaian tujuan pembelajaran. Lanjutkan pengayaan pada TP yang belum mencapai level Mahir.'
        : 'Perlu penguatan konsep dan latihan terarah pada Tujuan Pembelajaran yang masih berada di level Belum Berkembang atau Layak.',
    tpBreakdown: mcq.tpBreakdown,
    misconceptions: mcq.misconceptions,
    itemReviews: mcq.itemReviews,
  };
}

export function buildPedagogicalAnalytics(submissions, assessmentsById) {
  const diagKogSubs = [];
  const diagNonEntries = [];
  const sumatifSubs = [];

  for (const sub of submissions) {
    const asmt = assessmentsById[sub.assessment_id];
    if (!asmt) continue;
    if (asmt.assessment_type === 'diagnostik') {
      diagKogSubs.push(sub);
      if (sub.result_json?.nonCognitive) {
        diagNonEntries.push({
          studentName: sub.student_name,
          detail: sub.result_json.nonCognitive,
        });
      }
    } else if (asmt.assessment_type === 'diagnostik_kognitif') {
      diagKogSubs.push(sub);
    } else if (asmt.assessment_type === 'diagnostik_non_kognitif') {
      diagNonEntries.push({
        studentName: sub.student_name,
        detail: sub.result_json,
      });
    } else if (asmt.assessment_type === 'sumatif') {
      sumatifSubs.push(sub);
    }
  }

  const readinessDistribution = {
    Siap: 0,
    'Sebagian siap': 0,
    'Belum siap': 0,
  };
  const misconceptionMap = {};
  const diagTpStats = {};

  for (const sub of diagKogSubs) {
    const detail = sub.result_json;
    if (!detail) continue;
    if (readinessDistribution[detail.category] !== undefined) {
      readinessDistribution[detail.category] += 1;
    }
    for (const tp of detail.tpBreakdown || []) {
      if (!diagTpStats[tp.tpCode]) {
        diagTpStats[tp.tpCode] = { tpCode: tp.tpCode, scope: tp.scope, correct: 0, total: 0 };
      }
      diagTpStats[tp.tpCode].correct += tp.correct;
      diagTpStats[tp.tpCode].total += tp.total;
    }
    for (const mc of detail.misconceptions || []) {
      const key = `${mc.orderIndex}_${mc.selectedKey}`;
      if (!misconceptionMap[key]) {
        misconceptionMap[key] = {
          orderIndex: mc.orderIndex,
          tpCode: mc.tpCode,
          iktpCode: mc.iktpCode,
          selectedKey: mc.selectedKey,
          correctKey: mc.correctKey,
          note: mc.note,
          count: 0,
          students: [],
        };
      }
      misconceptionMap[key].count += 1;
      if (misconceptionMap[key].students.length < 8) {
        misconceptionMap[key].students.push(`${sub.student_name} (${sub.student_class})`);
      }
    }
  }

  const prerequisiteByTp = TP_LIST.map((tp) => {
    const st = diagTpStats[tp.code] || { correct: 0, total: 0 };
    const masteryPct =
      st.total > 0 ? Number(((st.correct / st.total) * 100).toFixed(1)) : null;
    return {
      tpCode: tp.code,
      scope: tp.scope,
      competency: tp.competency,
      correct: st.correct,
      total: st.total,
      masteryPct,
      needsClassicalReview: masteryPct !== null && masteryPct < 60,
    };
  });

  const sumatifTpMap = {};
  for (const tp of TP_LIST) {
    sumatifTpMap[tp.code] = {
      tpCode: tp.code,
      scope: tp.scope,
      competency: tp.competency,
      correct: 0,
      total: 0,
      levels: { 1: 0, 2: 0, 3: 0, 4: 0 },
      studentCount: 0,
    };
  }

  for (const sub of sumatifSubs) {
    const detail = sub.result_json;
    if (!detail) continue;
    for (const tp of detail.tpBreakdown || []) {
      const bucket = sumatifTpMap[tp.tpCode];
      if (!bucket) continue;
      bucket.correct += tp.correct;
      bucket.total += tp.total;
      bucket.levels[tp.kktpLevel] = (bucket.levels[tp.kktpLevel] || 0) + 1;
      bucket.studentCount += 1;
    }
  }

  const sumatifByTp = TP_LIST.map((tp) => {
    const b = sumatifTpMap[tp.code];
    const avgPct = b.total > 0 ? Number(((b.correct / b.total) * 100).toFixed(1)) : null;
    return {
      ...b,
      averagePct: avgPct,
      kktpRubric: tp.kktp,
    };
  });

  const nonCogProfileDist = { Tinggi: 0, Sedang: 0, Rendah: 0 };
  const aspectTotals = {};
  const supportFreq = {};

  for (const entry of diagNonEntries) {
    const detail = entry.detail;
    if (!detail) continue;
    if (nonCogProfileDist[detail.category] !== undefined) {
      nonCogProfileDist[detail.category] += 1;
    }
    for (const asp of detail.aspectScores || []) {
      if (!aspectTotals[asp.aspect]) {
        aspectTotals[asp.aspect] = { aspect: asp.aspect, sum: 0, count: 0 };
      }
      if (asp.score > 0) {
        aspectTotals[asp.aspect].sum += asp.score;
        aspectTotals[asp.aspect].count += 1;
      }
    }
    for (const sup of detail.supportSelections || []) {
      const baseLabel = sup.key === 'lainnya' ? 'Lainnya (kebutuhan khusus)' : sup.label;
      if (!supportFreq[sup.key]) {
        supportFreq[sup.key] = { key: sup.key, label: baseLabel, count: 0, notes: [] };
      }
      supportFreq[sup.key].count += 1;
      if (sup.key === 'lainnya' && detail.supportOtherText) {
        supportFreq[sup.key].notes.push(
          `${entry.studentName}: ${detail.supportOtherText}`
        );
      }
    }
  }

  return {
    counts: {
      diagnostikKognitif: diagKogSubs.length,
      diagnostikNonKognitif: diagNonEntries.length,
      sumatif: sumatifSubs.length,
    },
    readinessDistribution,
    prerequisiteByTp,
    topMisconceptions: Object.values(misconceptionMap)
      .sort((a, b) => b.count - a.count)
      .slice(0, 15),
    sumatifByTp,
    nonCognitive: {
      profileDistribution: nonCogProfileDist,
      aspectAverages: Object.values(aspectTotals).map((a) => ({
        aspect: a.aspect,
        averageScore: a.count > 0 ? Number((a.sum / a.count).toFixed(2)) : null,
        respondentCount: a.count,
      })),
      supportFrequency: Object.values(supportFreq).sort((a, b) => b.count - a.count),
    },
  };
}
