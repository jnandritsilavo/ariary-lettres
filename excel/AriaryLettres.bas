Attribute VB_Name = "AriaryLettres"
'==============================================================================
' ariary-lettres pour Excel : ecrire un montant en ariary en toutes lettres,
' en francais et en malagasy. Licence MIT.
'
' Fonctions utilisables directement dans une cellule :
'   =ARIARY_FR(A1)        -> "mille cinq cents ariary"
'   =ARIARY_MG(A1)        -> "dimanjato sy arivo ariary"
'   =ARIARY_LETTRES(A1; "mg"; VRAI; "premiere"; "classique")
'
' Installation : dans Excel, Alt+F11, puis Fichier > Importer un fichier,
' et choisissez AriaryLettres.bas. Enregistrez le classeur au format .xlsm.
'==============================================================================
Option Explicit

Private Const MAX_MONTANT As Double = 999999999999#

' Montant en lettres, en francais.
Public Function ARIARY_FR(ByVal Montant As Variant, Optional ByVal Majuscule As String = "aucune") As Variant
    ARIARY_FR = ARIARY_LETTRES(Montant, "fr", True, Majuscule, "classique")
End Function

' Montant en lettres, en malagasy.
Public Function ARIARY_MG(ByVal Montant As Variant, Optional ByVal Majuscule As String = "aucune") As Variant
    ARIARY_MG = ARIARY_LETTRES(Montant, "mg", True, Majuscule, "classique")
End Function

' Langue : "fr" ou "mg". Devise : VRAI pour ajouter "ariary".
' Majuscule : "aucune", "premiere", "mots" ou "toutes".
' Orthographe (francais) : "classique" ou "1990".
' Renvoie #VALEUR! si le montant est vide, negatif, decimal ou trop grand.
Public Function ARIARY_LETTRES(ByVal Montant As Variant, _
                               Optional ByVal Langue As String = "fr", _
                               Optional ByVal Devise As Boolean = True, _
                               Optional ByVal Majuscule As String = "aucune", _
                               Optional ByVal Orthographe As String = "classique") As Variant
    Dim n As Double
    Dim texte As String

    If Not LireMontant(Montant, n) Then
        ARIARY_LETTRES = CVErr(2015) ' #VALEUR!
        Exit Function
    End If

    Select Case LCase$(Langue)
        Case "fr"
            texte = Francais(n, (Orthographe = "1990"))
            If Devise Then
                If n >= 1000000# And Reste(n, 1000000#) = 0 Then
                    texte = texte & " d'ariary"
                Else
                    texte = texte & " ariary"
                End If
            End If
        Case "mg"
            texte = MgEntier(n)
            If Devise Then texte = texte & " ariary"
        Case Else
            ARIARY_LETTRES = CVErr(2015)
            Exit Function
    End Select

    ARIARY_LETTRES = Majuscules(texte, LCase$(Majuscule))
End Function

'------------------------------------------------------------------------------
' Lecture du montant
'------------------------------------------------------------------------------
Private Function LireMontant(ByVal Valeur As Variant, ByRef n As Double) As Boolean
    Dim s As String
    LireMontant = False
    If IsError(Valeur) Or IsEmpty(Valeur) Then Exit Function
    If VarType(Valeur) = vbString Then
        s = Replace(Replace(Replace(CStr(Valeur), " ", ""), Chr$(160), ""), ChrW$(8239), "")
        If Len(s) = 0 Then Exit Function
        If Not ChiffresSeulement(s) Then Exit Function
        If Len(s) > 12 Then Exit Function
        n = CDbl(s)
    ElseIf IsNumeric(Valeur) Then
        n = CDbl(Valeur)
    Else
        Exit Function
    End If
    If n < 0 Or n > MAX_MONTANT Then Exit Function
    If n <> Int(n) Then Exit Function
    LireMontant = True
End Function

Private Function ChiffresSeulement(ByVal s As String) As Boolean
    Dim i As Long
    For i = 1 To Len(s)
        If Mid$(s, i, 1) < "0" Or Mid$(s, i, 1) > "9" Then
            ChiffresSeulement = False
            Exit Function
        End If
    Next i
    ChiffresSeulement = True
End Function

' Reste de la division, sans debordement pour les grands nombres.
Private Function Reste(ByVal n As Double, ByVal d As Double) As Double
    Reste = n - Int(n / d) * d
End Function

Private Function Quotient(ByVal n As Double, ByVal d As Double) As Double
    Quotient = Int(n / d)
End Function

'------------------------------------------------------------------------------
' Francais
'------------------------------------------------------------------------------
Private Function FrUnite(ByVal i As Long) As String
    FrUnite = Choose(i + 1, "z" & ChrW(233) & "ro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", _
                     "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize")
End Function

Private Function FrDizaine(ByVal i As Long) As String
    FrDizaine = Choose(i, "dix", "vingt", "trente", "quarante", "cinquante", "soixante")
End Function

Private Function Fr99(ByVal n As Long, ByVal r90 As Boolean, ByVal invariable As Boolean) As String
    Dim d As Long, u As Long, et As String
    If r90 Then et = "-et-" Else et = " et "
    If n < 17 Then
        Fr99 = FrUnite(n)
        Exit Function
    End If
    If n < 20 Then
        Fr99 = "dix-" & FrUnite(n - 10)
        Exit Function
    End If
    d = n \ 10
    u = n Mod 10
    If d <= 6 Then
        If u = 0 Then
            Fr99 = FrDizaine(d)
        ElseIf u = 1 Then
            Fr99 = FrDizaine(d) & et & "un"
        Else
            Fr99 = FrDizaine(d) & "-" & FrUnite(u)
        End If
    ElseIf d = 7 Then
        If n = 71 Then
            Fr99 = "soixante" & et & "onze"
        Else
            Fr99 = "soixante-" & Fr99(n - 60, r90, False)
        End If
    ElseIf n = 80 Then
        If invariable Then Fr99 = "quatre-vingt" Else Fr99 = "quatre-vingts"
    Else
        Fr99 = "quatre-vingt-" & Fr99(n - 80, r90, False)
    End If
End Function

Private Function Fr999(ByVal n As Long, ByVal r90 As Boolean, ByVal invariable As Boolean) As String
    Dim c As Long, r As Long, sep As String, s As String
    If r90 Then sep = "-" Else sep = " "
    c = n \ 100
    r = n Mod 100
    If c = 1 Then
        s = "cent"
    ElseIf c > 1 Then
        If r = 0 And Not invariable Then
            s = FrUnite(c) & sep & "cents"
        Else
            s = FrUnite(c) & sep & "cent"
        End If
    End If
    If r > 0 Or c = 0 Then
        If Len(s) > 0 Then s = s & sep
        s = s & Fr99(r, r90, invariable)
    End If
    Fr999 = s
End Function

Private Function Francais(ByVal n As Double, ByVal r90 As Boolean) As String
    Dim milliards As Long, millions As Long, milliers As Long, unites As Long
    Dim sep As String, noms As String, bas As String

    If n = 0 Then
        Francais = "z" & ChrW(233) & "ro"
        Exit Function
    End If
    If r90 Then sep = "-" Else sep = " "

    milliards = CLng(Quotient(n, 1000000000#))
    millions = CLng(Quotient(Reste(n, 1000000000#), 1000000#))
    milliers = CLng(Quotient(Reste(n, 1000000#), 1000#))
    unites = CLng(Reste(n, 1000#))

    ' "million" et "milliard" sont des noms : toujours separes par une espace.
    If milliards > 0 Then
        noms = Fr999(milliards, r90, False) & IIf(milliards > 1, " milliards", " milliard")
    End If
    If millions > 0 Then
        If Len(noms) > 0 Then noms = noms & " "
        noms = noms & Fr999(millions, r90, False) & IIf(millions > 1, " millions", " million")
    End If

    If milliers = 1 Then
        bas = "mille"
    ElseIf milliers > 1 Then
        bas = Fr999(milliers, r90, True) & sep & "mille"
    End If
    If unites > 0 Then
        If Len(bas) > 0 Then bas = bas & sep
        bas = bas & Fr999(unites, r90, False)
    End If

    If Len(bas) > 0 Then
        If Len(noms) > 0 Then noms = noms & " "
        noms = noms & bas
    End If
    Francais = noms
End Function

'------------------------------------------------------------------------------
' Malagasy : de l'unite vers les grandes valeurs.
'   ambin'ny : entre l'unite et "folo" (11 a 19)
'   amby     : entre l'unite et une dizaine, et devant "zato" (100)
'   sy       : devant une centaine composee et devant arivo, alina, hetsy, tapitrisa
'   iray devient iraika devant ambin'ny et amby
'------------------------------------------------------------------------------
Private Function MgUnite(ByVal i As Long) As String
    MgUnite = Choose(i + 1, "aotra", "iray", "roa", "telo", "efatra", "dimy", "enina", "fito", "valo", "sivy")
End Function

Private Function MgDizaine(ByVal i As Long) As String
    MgDizaine = Choose(i, "folo", "roapolo", "telopolo", "efapolo", "dimampolo", "enimpolo", "fitopolo", "valopolo", "sivifolo")
End Function

Private Function MgCentaine(ByVal i As Long) As String
    MgCentaine = Choose(i, "zato", "roanjato", "telonjato", "efajato", "dimanjato", "eninjato", "fitonjato", "valonjato", "sivinjato")
End Function

Private Function Ajouter(ByVal liste As String, ByVal terme As String) As String
    If Len(liste) = 0 Then
        Ajouter = terme
    Else
        Ajouter = liste & " sy " & terme
    End If
End Function

Private Function MgMoinsDunMillion(ByVal n As Long) As String
    Dim u As Long, d As Long, c As Long, m As Long, a As Long, h As Long
    Dim bloc As String, lien As String, res As String

    u = n Mod 10
    d = (n \ 10) Mod 10
    c = (n \ 100) Mod 10
    m = (n \ 1000) Mod 10
    a = (n \ 10000) Mod 10
    h = (n \ 100000) Mod 10

    If u > 0 Then bloc = MgUnite(u)
    If d > 0 Then
        If Len(bloc) > 0 Then
            If u = 1 Then bloc = "iraika"
            If d = 1 Then
                bloc = bloc & " ambin'ny " & MgDizaine(d)
            Else
                bloc = bloc & " amby " & MgDizaine(d)
            End If
        Else
            bloc = MgDizaine(d)
        End If
    End If
    If c > 0 Then
        If Len(bloc) > 0 Then
            If c = 1 Then lien = "amby" Else lien = "sy"
            If bloc = "iray" And lien = "amby" Then bloc = "iraika"
            bloc = bloc & " " & lien & " " & MgCentaine(c)
        Else
            bloc = MgCentaine(c)
        End If
    End If

    res = bloc
    If m = 1 Then
        res = Ajouter(res, "arivo")
    ElseIf m > 1 Then
        res = Ajouter(res, MgUnite(m) & " arivo")
    End If
    If a > 0 Then res = Ajouter(res, MgUnite(a) & " alina")
    If h > 0 Then res = Ajouter(res, MgUnite(h) & " hetsy")
    MgMoinsDunMillion = res
End Function

Private Function MgEntier(ByVal n As Double) As String
    Dim millions As Double, r As Long, res As String
    If n = 0 Then
        MgEntier = "aotra"
        Exit Function
    End If
    millions = Quotient(n, 1000000#)
    r = CLng(Reste(n, 1000000#))
    If r > 0 Then res = MgMoinsDunMillion(r)
    If millions = 1 Then
        res = Ajouter(res, "iray tapitrisa")
    ElseIf millions > 1 Then
        res = Ajouter(res, MgEntier(millions) & " tapitrisa")
    End If
    MgEntier = res
End Function

'------------------------------------------------------------------------------
' Majuscules
'------------------------------------------------------------------------------
Private Function Majuscules(ByVal texte As String, ByVal mode As String) As String
    Dim i As Long, ch As String, avant As String, res As String
    Select Case mode
        Case "premiere", "premi" & ChrW(232) & "re"
            Majuscules = UCase$(Left$(texte, 1)) & Mid$(texte, 2)
        Case "toutes"
            Majuscules = UCase$(texte)
        Case "mots"
            avant = " "
            For i = 1 To Len(texte)
                ch = Mid$(texte, i, 1)
                If avant = " " Or avant = "-" Then ch = UCase$(ch)
                res = res & ch
                avant = Mid$(texte, i, 1)
            Next i
            Majuscules = res
        Case Else
            Majuscules = texte
    End Select
End Function
