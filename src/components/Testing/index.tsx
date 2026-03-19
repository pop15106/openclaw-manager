import { useState } from 'react';
import { motion } from 'framer-motion';
import { invoke } from '@tauri-apps/api/core';
import {
  CheckCircle,
  XCircle,
  Play,
  Loader2,
  Stethoscope,
  Send,
  ShieldCheck,
} from 'lucide-react';
import clsx from 'clsx';
import { testingLogger } from '../../lib/logger';

interface DiagnosticResult {
  name: string;
  passed: boolean;
  message: string;
  suggestion: string | null;
}

export function Testing() {
  const [diagnosticResults, setDiagnosticResults] = useState<DiagnosticResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [tgLoading, setTgLoading] = useState(false);
  const [tgStatus, setTgStatus] = useState<'idle' | 'waiting' | 'success' | 'error'>('idle');
  const [tgMessage, setTgMessage] = useState('');

  const runDiagnostics = async () => {
    testingLogger.action('运行系统诊断');
    testingLogger.info('开始系统诊断...');
    setLoading(true);
    setDiagnosticResults([]);
    try {
      const results = await invoke<DiagnosticResult[]>('run_doctor');
      testingLogger.info(`诊断完成，共 ${results.length} 项检查`);
      const passed = results.filter(r => r.passed).length;
      testingLogger.state('诊断结果', { total: results.length, passed, failed: results.length - passed });
      setDiagnosticResults(results);
    } catch (e) {
      testingLogger.error('诊断执行失败', e);
      setDiagnosticResults([{
        name: '诊断执行',
        passed: false,
        message: String(e),
        suggestion: '请检查 OpenClaw 是否正确安装',
      }]);
    } finally {
      setLoading(false);
    }
  };

  const testTelegramHitl = async () => {
    testingLogger.action('测试 Telegram HITL');
    setTgLoading(true);
    setTgStatus('waiting');
    setTgMessage('正在發送測試請求到 Telegram...');
    
    try {
      const response = await invoke<string>('test_telegram_hitl');
      const data = JSON.parse(response);
      
      if (data.status === 'approved') {
        setTgStatus('success');
        setTgMessage('測試成功！收到「核准 (Approved)」回傳。');
        testingLogger.info('Telegram HITL 測試成功：已核准');
      } else if (data.status === 'rejected') {
        setTgStatus('error');
        setTgMessage('測試結束：使用者「拒絕 (Rejected)」。');
        testingLogger.warn('Telegram HITL 測試結束：已拒絕');
      } else {
        setTgStatus('error');
        setTgMessage(`測試超時或狀態不詳：${data.status}`);
        testingLogger.error('Telegram HITL 測試超時');
      }
    } catch (e) {
      setTgStatus('error');
      setTgMessage(String(e));
      testingLogger.error('Telegram HITL 測試失敗', e);
    } finally {
      setTgLoading(false);
    }
  };

  // 统计结果
  const passedCount = diagnosticResults.filter(r => r.passed).length;
  const failedCount = diagnosticResults.filter(r => !r.passed).length;

  return (
    <div className="h-full overflow-y-auto scroll-container pr-2">
      <div className="max-w-4xl space-y-6">
        {/* 诊断测试 */}
        <div className="bg-dark-700 rounded-2xl p-6 border border-dark-500">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <Stethoscope size={20} className="text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">系统诊断</h3>
                <p className="text-xs text-gray-500">
                  检查 OpenClaw 安装和配置状态
                </p>
              </div>
            </div>
            <button
              onClick={runDiagnostics}
              disabled={loading}
              className="btn-primary flex items-center gap-2"
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Play size={16} />
              )}
              运行诊断
            </button>
          </div>

          {/* 诊断结果统计 */}
          {diagnosticResults.length > 0 && (
            <div className="flex gap-4 mb-4 p-3 bg-dark-600 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-400" />
                <span className="text-sm text-green-400">{passedCount} 项通过</span>
              </div>
              {failedCount > 0 && (
                <div className="flex items-center gap-2">
                  <XCircle size={16} className="text-red-400" />
                  <span className="text-sm text-red-400">{failedCount} 项失败</span>
                </div>
              )}
            </div>
          )}

          {/* 诊断结果列表 */}
          {diagnosticResults.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              {diagnosticResults.map((result, index) => (
                <div
                  key={index}
                  className={clsx(
                    'flex items-start gap-3 p-3 rounded-lg',
                    result.passed ? 'bg-green-500/10' : 'bg-red-500/10'
                  )}
                >
                  {result.passed ? (
                    <CheckCircle size={18} className="text-green-400 mt-0.5 flex-shrink-0" />
                  ) : (
                    <XCircle size={18} className="text-red-400 mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p
                      className={clsx(
                        'text-sm font-medium',
                        result.passed ? 'text-green-400' : 'text-red-400'
                      )}
                    >
                      {result.name}
                    </p>
                    <p className="text-xs text-gray-400 mt-1 whitespace-pre-wrap break-words">{result.message}</p>
                    {result.suggestion && (
                      <p className="text-xs text-amber-400 mt-1">
                        💡 {result.suggestion}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* 空状态 */}
          {diagnosticResults.length === 0 && !loading && (
            <div className="text-center py-8 text-gray-500">
              <Stethoscope size={48} className="mx-auto mb-3 opacity-30" />
              <p>点击"运行诊断"按钮开始检查系统状态</p>
            </div>
          )}
        </div>

        {/* Telegram HITL 測試 */}
        <div className="bg-dark-700 rounded-2xl p-6 border border-dark-500">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <Send size={20} className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Telegram HITL 審批測試</h3>
                <p className="text-xs text-gray-500">
                  測試機器人發送審批訊息與接收點擊回傳的能力
                </p>
              </div>
            </div>
            <button
              onClick={testTelegramHitl}
              disabled={tgLoading}
              className={clsx(
                "btn-primary flex items-center gap-2",
                tgLoading && "opacity-50 cursor-not-allowed"
              )}
            >
              {tgLoading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Send size={16} />
              )}
              {tgLoading ? "等待審批中..." : "發送測試審批"}
            </button>
          </div>

          {tgStatus !== 'idle' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={clsx(
                'p-4 rounded-xl border flex items-start gap-3',
                tgStatus === 'waiting' && 'bg-blue-500/10 border-blue-500/20',
                tgStatus === 'success' && 'bg-green-500/10 border-green-500/20',
                tgStatus === 'error' && 'bg-red-500/10 border-red-500/20'
              )}
            >
              {tgStatus === 'waiting' && <Loader2 size={18} className="text-blue-400 mt-0.5 animate-spin flex-shrink-0" />}
              {tgStatus === 'success' && <ShieldCheck size={18} className="text-green-400 mt-0.5 flex-shrink-0" />}
              {tgStatus === 'error' && <XCircle size={18} className="text-red-400 mt-0.5 flex-shrink-0" />}
              
              <div className="flex-1 min-w-0">
                <p className={clsx(
                  'text-sm font-medium',
                  tgStatus === 'waiting' && 'text-blue-400',
                  tgStatus === 'success' && 'text-green-400',
                  tgStatus === 'error' && 'text-red-400'
                )}>
                  {tgStatus === 'waiting' ? '發送中 / 等待手機操作' : 
                   tgStatus === 'success' ? '測試通過' : '測試失敗/結束'}
                </p>
                <p className="text-xs text-gray-400 mt-1">{tgMessage}</p>
                {tgStatus === 'waiting' && (
                  <p className="text-xs text-amber-400 mt-2 bg-amber-400/10 p-2 rounded border border-amber-400/20">
                    💡 **請檢查您的手機 Telegram**，並點擊訊息中的 Approve 按鈕。
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {!tgLoading && tgStatus === 'idle' && (
            <div className="text-sm text-gray-500 bg-dark-600/50 p-4 rounded-xl border border-dark-500 border-dashed">
              <p>點擊按鈕後，系統會透過機器人傳送一則帶有 Approve/Reject 按鈕的訊息到您的 Telegram。這可以用來驗證：</p>
              <ul className="mt-2 space-y-1 ml-4 list-disc text-xs">
                <li>Bot Token 是否正確</li>
                <li>Chat ID 是否能接收訊息</li>
                <li>Manager 是否能正確監聽您的點擊動作</li>
              </ul>
            </div>
          )}
        </div>

        <div className="bg-dark-700/50 rounded-xl p-4 border border-dark-500">
          <h4 className="text-sm font-medium text-gray-400 mb-2">诊断说明</h4>
          <ul className="text-sm text-gray-500 space-y-1">
            <li>• 系统诊断会检查 Node.js、OpenClaw 安装、配置文件等状态</li>
            <li>• AI 连接测试请前往 <span className="text-claw-400">AI 配置</span> 页面进行</li>
            <li>• 渠道测试请前往 <span className="text-claw-400">消息渠道</span> 页面进行</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
