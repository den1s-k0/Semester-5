import java.io.PrintStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;


public class Spectral {
    static boolean verbose = false;
    static PrintStream out;
    static final double[][] A = {{1, 1, 2, 1}, {1, 2, 1, 1},
                                 {2, 1, 4, 1}, {1, 1, 1, 1}};

    static String f(double x, int d) {
        return String.format(Locale.US, "%." + d + "f", x);
    }
    static String e(double x) { return String.format(Locale.US, "%.2e", x); }
    static void v(String s) { if (verbose) out.println(s); }

    static String vecStr(double[] x, int d) {
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < x.length; i++) {
            if (i > 0) sb.append(", ");
            sb.append(f(x[i], d));
        }
        return sb.append("]").toString();
    }

    static void show(String name, double[][] m, int d) {
        out.println(name + " =");
        for (double[] row : m) out.println("   " + vecStr(row, d));
    }

    static double[][] eye(int n) {
        double[][] r = new double[n][n];
        for (int i = 0; i < n; i++) r[i][i] = 1;
        return r;
    }

    static double[][] mul(double[][] a, double[][] b) {
        int n = a.length;
        double[][] c = new double[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                for (int k = 0; k < n; k++) c[i][j] += a[i][k] * b[k][j];
        return c;
    }

    static double[][] transpose(double[][] a) {
        int n = a.length;
        double[][] t = new double[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) t[j][i] = a[i][j];
        return t;
    }

    static double[] mulVec(double[][] a, double[] x) {
        double[] y = new double[x.length];
        for (int i = 0; i < x.length; i++)
            for (int j = 0; j < x.length; j++) y[i] += a[i][j] * x[j];
        return y;
    }

    static double dot(double[] x, double[] y) {
        double s = 0;
        for (int i = 0; i < x.length; i++) s += x[i] * y[i];
        return s;
    }

    static double norm(double[] x) { return Math.sqrt(dot(x, x)); }

    static double[] scale(double[] x, double c) {
        double[] r = new double[x.length];
        for (int i = 0; i < x.length; i++) r[i] = x[i] * c;
        return r;
    }

    static double offdiag2(double[][] m) {
        double s = 0;
        for (int i = 0; i < m.length; i++)
            for (int j = 0; j < m.length; j++) if (i != j) s += m[i][j] * m[i][j];
        return s;
    }

    static double lowerMax(double[][] m) {
        double r = 0;
        for (int i = 1; i < m.length; i++)
            for (int j = 0; j < i; j++) r = Math.max(r, Math.abs(m[i][j]));
        return r;
    }

    static double[] unit(double[] x) { return scale(x, 1 / norm(x)); }

    static double residual(double lam, double[] x) {
        double[] u = unit(x), ax = mulVec(A, u);
        double s = 0;
        for (int i = 0; i < u.length; i++) s += Math.pow(ax[i] - lam * u[i], 2);
        return Math.sqrt(s);
    }

    static final class Fr {
        static final Fr ONE = new Fr(1, 1);
        final long n, d;
        Fr(long n, long d) {
            if (d < 0) { n = -n; d = -d; }
            long g = gcd(Math.abs(n), d);
            if (g > 1) { n /= g; d /= g; }
            this.n = n; this.d = d;
        }
        static long gcd(long a, long b) {
            return b == 0 ? Math.max(a, 1) : gcd(b, a % b);
        }
        Fr add(Fr o) { return new Fr(n * o.d + o.n * d, d * o.d); }
        Fr mul(Fr o) { return new Fr(n * o.n, d * o.d); }
        Fr div(Fr o) { return new Fr(n * o.d, d * o.n); }
        Fr neg() { return new Fr(-n, d); }
        boolean isZero() { return n == 0; }
        double val() { return (double) n / d; }
        public String toString() { return d == 1 ? "" + n : n + "/" + d; }
    }

    static Fr[][] frEye(int n) {
        Fr[][] r = new Fr[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) r[i][j] = new Fr(i == j ? 1 : 0, 1);
        return r;
    }

    static Fr[][] frMul(Fr[][] a, Fr[][] b) {
        int n = a.length;
        Fr[][] c = new Fr[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) {
                Fr s = new Fr(0, 1);
                for (int k = 0; k < n; k++) s = s.add(a[i][k].mul(b[k][j]));
                c[i][j] = s;
            }
        return c;
    }

    static void showFr(String name, Fr[][] m) {
        out.println(name + " =");
        for (Fr[] row : m) {
            StringBuilder sb = new StringBuilder("   ");
            for (Fr x : row) sb.append(String.format("%8s", x));
            out.println(sb);
        }
    }


    static Fr[][] danilevsky(double[][] a, Fr[] p) {
        int n = a.length, step = 0;
        Fr[][] cur = new Fr[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) cur[i][j] = new Fr((long) a[i][j], 1);
        Fr[][] s = frEye(n);
        for (int r = n - 1; r >= 1; r--) {
            step++;
            Fr piv = cur[r][r - 1];    
            if (piv.isZero())
                throw new IllegalStateException("нерегулярный случай");
            Fr[][] m = frEye(n), mi = frEye(n);
            for (int j = 0; j < n; j++) {
                m[r - 1][j] = cur[r][j].neg().div(piv); 
                mi[r - 1][j] = cur[r][j];
            }
            m[r - 1][r - 1] = Fr.ONE.div(piv);
            Fr[][] am = frMul(cur, m);
            cur = frMul(mi, am);   
            s = frMul(s, m);
            if (verbose) {
                out.println("-- шаг " + step + ": приводится строка " + (r + 1)
                        + ", ведущий элемент = " + piv);
                showFr("M" + step, m); showFr("M" + step + "^-1", mi);
                showFr("A*M" + step, am); showFr("A" + step, cur);
            }
        }
        System.arraycopy(cur[0], 0, p, 0, n);
        if (verbose) showFr("S = M1*M2*M3", s);
        return s;
    }

    static double[] polyRoots(Fr[] p, double[][] br) {
        int n = p.length;
        double[] roots = new double[br.length];
        for (int t = 0; t < br.length; t++) {
            double lo = br[t][0], hi = br[t][1];
            for (int it = 0; it < 60; it++) {
                double mid = (lo + hi) / 2;
                if (poly(p, lo) * poly(p, mid) <= 0) hi = mid; else lo = mid;
            }
            double x = (lo + hi) / 2;
            for (int it = 0; it < 50; it++) {
                double dx = poly(p, x) / dpoly(p, x);
                x -= dx;
                if (Math.abs(dx) < 1e-13) break;
            }
            roots[t] = x;
            v("корень в [" + br[t][0] + "; " + br[t][1] + "]: " + f(x, 10));
        }
        return roots;
    }

    static double poly(Fr[] p, double x) {
        int n = p.length;
        double s = Math.pow(x, n);
        for (int i = 0; i < n; i++) s -= p[i].val() * Math.pow(x, n - 1 - i);
        return s;
    }

    static double dpoly(Fr[] p, double x) {
        int n = p.length;
        double s = n * Math.pow(x, n - 1);
        for (int i = 0; i < n - 1;
                i++) s -= p[i].val() * (n - 1 - i) * Math.pow(x, n - 2 - i);
        return s;
    }

    static double[] frobVector(Fr[][] s, double lam) {
        int n = s.length;
        double[] x = new double[n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                x[i] += s[i][j].val() * Math.pow(lam, n - 1 - j);
        return x;
    }


    static final class JacobiResult {
        double[][] a, v;
        int rotations;
        List<Double> t2 = new ArrayList<>();
    }

    static JacobiResult jacobi(double[][] a0, double eps, boolean print) {
        int n = a0.length;
        double[][] a = new double[n][];
        for (int i = 0; i < n; i++) a[i] = a0[i].clone();
        double[][] vv = eye(n);
        JacobiResult res = new JacobiResult();
        res.t2.add(offdiag2(a));
        int k = 0;
        while (Math.sqrt(offdiag2(a)) > eps && k < 200) {
            double[] sig = new double[n];  
            int bi = 0;
            for (int i = 0; i < n; i++) {
                double s = 0;
                for (int j = 0; j < n; j++) s += a[i][j] * a[i][j];
                sig[i] = s - a[i][i] * a[i][i];
                if (sig[i] > sig[bi]) bi = i; 
            }
            int bj = bi == 0 ? 1 : 0;
            for (int j = 0; j < n; j++)             
                if (j != bi && Math.abs(a[bi][j]) > Math.abs(a[bi][bj])) bj = j;
            int p = Math.min(bi, bj), q = Math.max(bi, bj);
            double akk = a[p][p], all = a[q][q], akl = a[p][q], mu, c, s;
            if (Math.abs(akk - all) < 1e-15) {      
                c = Math.sqrt(0.5); s = Math.signum(akl) * c;
                        mu = Double.POSITIVE_INFINITY;
            } else {
                mu = 2 * akl / (akk - all);        
                double r = 1 / Math.sqrt(1 + mu * mu);
                c = Math.sqrt(0.5 * (1 + r));
                s = Math.signum(mu) * Math.sqrt(0.5 * (1 - r));
            }
            double[][] t = eye(n);
            t[p][p] = c; t[q][q] = c; t[p][q] = -s; t[q][p] = s;
            a = mul(transpose(t), mul(a, t));     
            vv = mul(vv, t);     
            k++;
            res.t2.add(offdiag2(a));
            if (print) {
                v("-- вращение " + k + ": sigma = " + vecStr(sig, 4) + ", (p,q) = ("
                        + (p + 1) + "," + (q + 1) + "), a_pq = " + f(akl, 6));
                v("   tg2phi = " + f(mu, 6) + ", cos = " + f(c, 6) + ", sin = "
                        + f(s, 6)
                        + ", phi = " + f(Math.atan2(s, c), 6));
                if (verbose) { show("T", t, 5); show("A(" + k + ")", a, 5); }
                v("   t^2(A) = " + e(res.t2.get(k)));
            }
        }
        res.a = a; res.v = vv; res.rotations = k;
        return res;
    }


    static double[][][] gramSchmidt(double[][] m) {
        int n = m.length;
        double[][] q = new double[n][n], r = new double[n][n];
        for (int j = 0; j < n; j++) {
            double[] vj = new double[n];
            for (int i = 0; i < n; i++) vj[i] = m[i][j];
            for (int i = 0; i < j; i++) {
                double rij = 0;
                for (int t = 0; t < n; t++) rij += q[t][i] * m[t][j];
                r[i][j] = rij;
                for (int t = 0; t < n; t++) vj[t] -= rij * q[t][i];
            }
            r[j][j] = norm(vj);
            for (int t = 0; t < n; t++) q[t][j] = vj[t] / r[j][j];
        }
        return new double[][][]{q, r};
    }


    static double[][][] qrBasic(double[][] a0, double eps, int[] count) {
        int n = a0.length;
        double[][] a = new double[n][];
        for (int i = 0; i < n; i++) a[i] = a0[i].clone();
        double[][] p = eye(n);
        int k = 0;
        while (k < 500) {
            double[][][] qr = gramSchmidt(a);
            a = mul(qr[1], qr[0]);            
            p = mul(p, qr[0]);                 
            k++;
            double[] d = new double[n];
            for (int i = 0; i < n; i++) d[i] = a[i][i];
            v("k = " + k + "  диагональ = " + vecStr(d, 5) + "  max|a_ij|(i>j) = "
                    + e(lowerMax(a)));
            if (k == 1 && verbose) { show("Q1", qr[0], 5); show("R1", qr[1], 5);
                    show("A1", a, 5); }
            if (lowerMax(a) < eps) break;
        }
        count[0] = k;
        return new double[][][]{a, p};
    }

    static double[] qrShift(double[][] a0, double eps, int[] count) {
        int n = a0.length, k = 0;
        double[][] a = new double[n][];
        for (int i = 0; i < n; i++) a[i] = a0[i].clone();
        List<Double> eig = new ArrayList<>();
        for (int m = n; m > 1; m--) {
            while (true) {
                double mu = a[m - 1][m - 1];
                double[][] sh = new double[m][m];
                for (int i = 0; i < m; i++)
                    for (int j = 0; j < m; j++) sh[i][j] = a[i][j] - (i == j
                            ? mu : 0);
                double[][][] qr = gramSchmidt(sh);
                a = mul(qr[1], qr[0]);
                for (int i = 0; i < m; i++) a[i][i] += mu;
                k++;
                double res = 0;
                for (int j = 0; j < m - 1; j++) res = Math.max(res,
                        Math.abs(a[m - 1][j]));
                v("k = " + k + "  порядок m = " + m + "  сдвиг = " + f(mu, 8)
                        + "  max|a_mj| = " + e(res));
                if (res < eps) break;
            }
            eig.add(a[m - 1][m - 1]);

            double[][] b = new double[m - 1][m - 1];
            for (int i = 0; i < m - 1; i++) System.arraycopy(a[i], 0, b[i], 0,
                    m - 1);
            a = b;
        }
        eig.add(a[0][0]);
        count[0] = k;
        double[] r = new double[eig.size()];
        for (int i = 0; i < r.length; i++) r[i] = eig.get(i);
        return r;
    }

    static double[] power(double[] z0, double eps, int[] count) {
        double[] z = unit(z0);
        double lam = 0;
        for (int k = 1; k <= 500; k++) {
            double[] y = mulVec(A, z), ratio = new double[z.length];
            double mn = Double.MAX_VALUE, mx = -Double.MAX_VALUE, sum = 0;
            for (int i = 0; i < z.length; i++) {
                ratio[i] = y[i] / z[i];
                mn = Math.min(mn, ratio[i]);
                mx = Math.max(mx, ratio[i]);
                sum += ratio[i];
            }
            lam = sum / z.length;
            z = unit(y);
            v("k = " + k + "  y/z = " + vecStr(ratio, 8)
                    + "  max-min = " + e(mx - mn));
            if (verbose) v("     z(" + k + ") = " + vecStr(z, 8));
            count[0] = k;
            if (mx - mn < eps) break;
        }
        double[] res = new double[z.length + 1];
        res[0] = lam;
        System.arraycopy(z, 0, res, 1, z.length);
        return res;
    }

    public static void main(String[] args) throws Exception {
        out = new PrintStream(System.out, true, "UTF-8");
        String which = "all";
        for (String s : args) { if (s.equals("-v")) verbose = true;
                else which = s; }
        boolean all = which.equals("all");
        int n = A.length;

        double[][] ref = jacobi(A, 1e-14, false).a;
        double[] lr = {ref[0][0], ref[1][1], ref[2][2], ref[3][3]};
        java.util.Arrays.sort(lr);
        double sumSq = 0;
        for (double[] row : A) for (double x : row) sumSq += x * x;
        out.println("Матрица A:");
        for (double[] row : A) out.println("   " + vecStr(row, 0));
        out.println("||A||_F^2 = " + f(sumSq, 0) + ",  Sp A = " + f(A[0][0]
                + A[1][1] + A[2][2] + A[3][3], 0));

        if (all || which.equals("danilevsky")) {
            out.println("\n[1] Метод Данилевского");
            Fr[] p = new Fr[n];
            Fr[][] s = danilevsky(A, p);
            out.println("p1..p4 = " + java.util.Arrays.toString(p));
            double[] lam = polyRoots(p, new double[][]{{6, 7}, {1, 2}, {0, 1},
                    {-1, 0}});
            out.println("корни P(l): " + vecStr(lam, 8));
            StringBuilder sb = new StringBuilder();
            for (double l : lam) sb.append(e(residual(l, frobVector(s,
                    l)))).append(" ");
            out.println("невязки векторов x = S y: " + sb);
        }
        if (all || which.equals("jacobi")) {
            JacobiResult j = jacobi(A, 1e-6, true);
            out.println("\n[2] Метод вращений Якоби: вращений " + j.rotations);
            StringBuilder sb = new StringBuilder("t^2(A_k):");
            for (int i = 0; i < j.t2.size(); i++) {
                if (i > 0 && i % 6 == 0) sb.append("\n         ");
                sb.append(" ").append(e(j.t2.get(i)));
            }
            out.println(sb);
            double[] d = new double[n];
            for (int i = 0; i < n; i++) d[i] = j.a[i][i];
            out.println("диагональ: " + vecStr(d, 8));
            if (verbose) show("V", j.v, 6);
            sb = new StringBuilder("невязки:");
            for (int i = 0; i < n; i++) {
                double[] col = new double[n];
                for (int r = 0; r < n; r++) col[r] = j.v[r][i];
                sb.append(" ").append(e(residual(d[i], col)));
            }
            out.println(sb);
        }
        if (all || which.equals("qr")) {
            int[] cnt = new int[1];
            double[][][] r = qrBasic(A, 1e-6, cnt);
            out.println("\n[3] QR-алгоритм: итераций " + cnt[0]);
            double[] d = new double[n];
            for (int i = 0; i < n; i++) d[i] = r[0][i][i];
            out.println("диагональ A_k: " + vecStr(d, 8));
            if (verbose) show("P", r[1], 5);
            double[] es = qrShift(A, 1e-10, cnt);
            out.println("со сдвигом: итераций " + cnt[0]);
            out.println("  собственные значения: " + vecStr(es, 8));
        }
        if (all || which.equals("power")) {
            int[] cnt = new int[1];
            out.println("\n[4] Степенной метод");
            double[] pw = power(new double[]{1, 1, 1, 1}, 1e-8, cnt);
            out.println("итераций " + cnt[0] + ", lambda1 = " + f(pw[0], 8));
            double[] x1 = java.util.Arrays.copyOfRange(pw, 1, 5);
            out.println("x1 = " + vecStr(x1, 6));
            out.println("невязка: " + e(residual(pw[0], x1)));
        }
        out.println("\nКонтроль (Якоби, eps = 1e-14): "
                + vecStr(new double[]{lr[3], lr[2], lr[1], lr[0]}, 8));
    }
}

